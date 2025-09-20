const BASE_URL = 'https://emkc.org/api/v2/piston';

export async function getRuntimes() {
    try {
        const response = await fetch(`${BASE_URL}/runtimes`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching runtimes:', error);
        throw error;
    }
}

export async function executeCode(language, code) {
    try {
        const response = await fetch(`${BASE_URL}/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                language,
                version: '*',  // Latest version
                files: [{
                    content: code
                }]
            })
        });
        
        const data = await response.json();
        return {
            output: data.run.output,
            error: data.run.stderr,
            exitCode: data.run.code
        };
    } catch (error) {
        console.error('Error executing code:', error);
        throw error;
    }
}