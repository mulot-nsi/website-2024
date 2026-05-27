export type QueryTuples = [string, string][];

export function renderHtml(data: QueryTuples): string {
    const VALID_KEYS = ['nom', 'prenom', 'annee_scolaire', 'classe', 'options', 'poursuite', 'createur', 'mot_de_passe'];

    const hasData = data.length > 0;

    const tableRows = data
        .map(([key, value]) => {
            const isInvalid = !VALID_KEYS.includes(key);
            const errorClass = isInvalid ? ' class="error"' : '';

            return `
      <tr${errorClass}>
        <td>${key}</td>
        <td>${value}</td>
      </tr>
    `;
        }).join('');

    return `<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Réponse</title>
    <style>
        /* CSS Reset */
        html {box-sizing: border-box;font-size: 16px;}
        *, *:before, *:after {box-sizing: inherit;}
        body, h1, h2, h3, h4, h5, h6, p, ol, ul {margin: 0;padding: 0;font-weight: normal;}
        ol, ul {list-style: none;}
        img {max-width: 100%;height: auto;}

        .styled-table {
            border-collapse: collapse;
            margin: 25px;
            font-size: 0.9em;
            font-family: sans-serif;
            min-width: 400px;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.15);
        }

        .styled-table thead tr {
            background-color: #009879;
            color: #ffffff;
            text-align: left;
        }

        .styled-table th,
        .styled-table td {
            padding: 12px 15px;
        }

        .styled-table tbody tr {
            border-bottom: 1px solid #dddddd;
        }

        .styled-table tbody tr.error {
            color: red;
            background-color:#ffe8e8;
        }

        .styled-table tbody tr.error:nth-of-type(even) {
            color: red;
            background-color:#ffe0e0;
        }

        .styled-table tbody tr:nth-of-type(even) {
            background-color: #f3f3f3;
        }

        .styled-table tbody tr:last-of-type {
            border-bottom: 2px solid #009879;
        }

        .styled-table tbody tr.active-row {
            font-weight: bold;
            color: #009879;
        }
    </style>
</head>
<body>
    <table class="styled-table">
        <thead>
            <tr>
                <th>Descripteur</th>
                <th>Valeur</th>
            </tr>
        </thead>
        <tbody>
            ${hasData ? tableRows : '<tr><td colspan="2">Pas de données</td></tr>'}
        </tbody>
    </table>
</body>
</html>`;
}

