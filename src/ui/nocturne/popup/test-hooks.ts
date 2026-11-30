import {saveFile} from '../../utils';

// Browser tests drive the popup through this socket; the port matches the
// message server in tests/browser/environment.js.
export function connectToTestServer() {
    const socket = new WebSocket('ws://localhost:8894');
    socket.onopen = () => {
        socket.send(JSON.stringify({
            data: {
                type: 'popup',
                uuid: `ready-${document.location.pathname}`,
            },
            id: null,
        }));
    };
    socket.onmessage = (e) => {
        const respond = (message: {id?: number; data?: any; error?: string}) => socket.send(JSON.stringify(message));
        try {
            const {type, id, data}: {type: string; id: number; data: any} = JSON.parse(e.data);
            switch (type) {
                case 'popup-click':
                case 'popup-exists': {
                    // The element may not be rendered yet
                    const check = () => {
                        const element: HTMLElement | null = document.querySelector(data);
                        if (!element) {
                            requestIdleCallback(check, {timeout: 500});
                            return;
                        }
                        if (type === 'popup-click') {
                            element.click();
                            respond({id});
                        } else {
                            respond({id, data: true});
                        }
                    };
                    check();
                    break;
                }
                case 'popup-saveFile': {
                    saveFile(data.name, data.content);
                    respond({id});
                    break;
                }
                default:
            }
        } catch (err) {
            respond({error: String(err)});
        }
    };
}
