import { renderHtml } from './_templates/formTemplate';

export async function GET(request: Request) {
    const url = new URL(request.url);
    const data = Array.from(url.searchParams);

    return new Response(
        renderHtml(data),
        {
            headers: {
                'Content-Type': 'text/html; charset=utf-8',
            },
        }
    );
}