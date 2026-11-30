import {m} from 'malevic';
import {sync} from 'malevic/dom';

import type {DevToolsData, ExtensionData} from '../../definitions';
import Connector from '../connect/connector';

import Body from './components/body';

declare const __CHROMIUM_MV3__: boolean;

function renderBody(data: ExtensionData, devToolsData: DevToolsData, actions: Connector) {
    sync(document.body, <Body data={data} devtools={devToolsData} actions={actions} />);
}

async function start(): Promise<void> {
    const connector = new Connector();
    window.addEventListener('unload', () => connector.disconnect(), {passive: true});

    let [data, devToolsData] = await Promise.all([
        connector.getData(),
        connector.getDevToolsData(),
    ]);
    renderBody(data, devToolsData, connector);
    connector.subscribeToChanges(async (data_) => {
        data = data_;
        devToolsData = await connector.getDevToolsData();
        renderBody(data, devToolsData, connector);
    });
}

start();

declare const __TEST__: boolean;
if (__TEST__) {
    const socket = new WebSocket(`ws://localhost:8894`);
    socket.onopen = async () => {
        socket.send(JSON.stringify({
            data: {
                type: 'devtools',
                uuid: `ready-${document.location.pathname}`,
            },
            id: null,
        }));
    };
    socket.onmessage = (e) => {
        const respond = (message: {id: number; data?: string | boolean; error?: string}) => socket.send(JSON.stringify(message));
        const message: {type: string; id: number; data: string} = JSON.parse(e.data);
        const {type, id, data} = message;
        // The editor renders only after the page has its data, which may be
        // after the test socket connects
        const withEditor = (callback: (textarea: HTMLTextAreaElement, buttonReset: HTMLButtonElement, buttonApply: HTMLButtonElement) => void) => {
            const textarea: HTMLTextAreaElement | null = document.querySelector('.config-editor textarea.editor');
            if (!textarea) {
                requestIdleCallback(() => withEditor(callback), {timeout: 500});
                return;
            }
            const [buttonReset, buttonApply] = document.querySelectorAll<HTMLButtonElement>('.config-editor .buttons button');
            try {
                callback(textarea, buttonReset, buttonApply);
            } catch (err) {
                respond({id, error: String(err)});
            }
        };
        try {
            switch (type) {
                case 'devtools-click': {
                    let attempts = 4;
                    const click = () => {
                        const element: HTMLElement | null = document.querySelector(data);
                        if (element) {
                            element.click();
                            respond({id, data: true});
                        } else if (attempts === 0) {
                            respond({id, data: false});
                        } else {
                            attempts--;
                            requestIdleCallback(click, {timeout: 500});
                        }
                    };

                    click();
                    break;
                }
                case 'devtools-exists': {
                    // The required element may not exist yet
                    let attempts = 4;
                    const check = () => {
                        const element: HTMLElement | null = document.querySelector(data);
                        if (element) {
                            respond({id, data: true});
                        } else if (attempts === 0) {
                            respond({id, data: false});
                        } else {
                            attempts--;
                            requestIdleCallback(check, {timeout: 500});
                        }
                    };

                    check();
                    break;
                }
                case 'devtools-paste':
                    withEditor((textarea, _, buttonApply) => {
                        textarea.value = data;
                        buttonApply.click();
                        respond({id});
                    });
                    break;
                case 'devtools-reset':
                    withEditor((_, buttonReset) => {
                        respond({id});
                        buttonReset.click();
                        (document.querySelector('button.message-box__button-ok') as HTMLButtonElement).click();
                    });
                    break;
            }
        } catch (err) {
            respond({id, error: String(err)});
        }
    };
}

if (__CHROMIUM_MV3__) {
    // See getExtensionPageTabMV3() for explanation of what it is
    chrome.runtime.onMessage.addListener((message, _, sendResponse) => {
        if (message === 'getExtensionPageTabMV3_ping') {
            sendResponse('getExtensionPageTabMV3_pong');
        }
    });
}
