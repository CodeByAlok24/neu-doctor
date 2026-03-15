// Neutralino Stub - Provides basic Neutralino object
if (!window.Neutralino) {
    window.Neutralino = {
        init: function() {
            console.log('Neutralino initialized');
            if (window.NL_TOKEN) {
                sessionStorage.setItem('NL_TOKEN', window.NL_TOKEN);
            }
        },
        os: {
            execCommand: async function(cmd) {
                // Stub implementation
                return { stdOut: '', stdErr: '', exitCode: 0 };
            }
        },
        filesystem: {
            readFile: async function(path) {
                // Stub implementation
                return '';
            },
            readDirectory: async function(path) {
                // Stub implementation
                return [];
            }
        },
        computer: {
            getKernelInfo: async function() {
                // Stub implementation
                return { variant: 'Unknown' };
            },
            getMemoryInfo: async function() {
                // Stub implementation
                return { physical: { total: 0, available: 0 } };
            }
        },
        app: {
            exit: function() {
                console.log('App exit called');
            }
        },
        events: {
            on: function(event, callback) {
                // Stub implementation
            }
        }
    };
}
