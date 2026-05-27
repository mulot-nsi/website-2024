import { renderHtml } from './_templates/formTemplate';

export async function POST(request: Request) {
    const formData = await request.formData();
    const data = Array.from(formData.entries()) as [string, string][];

    return new Response(
        renderHtml(data),
        {
            headers: {
                'Content-Type': 'text/html; charset=utf-8',
            },
        }
    );
}