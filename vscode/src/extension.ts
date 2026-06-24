import type { ExtensionContext } from 'vscode';
import {
    LanguageClient,
    type LanguageClientOptions,
    type ServerOptions,
    TransportKind,
} from 'vscode-languageclient/node';

let client: LanguageClient | undefined;

export async function activate(_context: ExtensionContext) {
    const serverOptions: ServerOptions = {
        command: 'pmlang-lsp',
        transport: TransportKind.stdio,
    };

    const clientOptions: LanguageClientOptions = {
        documentSelector: [{ scheme: 'file', language: 'pmlang' }],
    };

    client = new LanguageClient(
        'pmlang-lsp',
        'PMLang Language Server',
        serverOptions,
        clientOptions,
    );

    await client.start();
}

export async function deactivate() {
    await client?.stop();
}
