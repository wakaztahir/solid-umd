# Solid UMD

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SolidJS UMD Production Test</title>
    <!-- Modern Typography -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #2c4f7c;
            --primary-hover: #3e5f8a;
            --bg: #0f172a;
            --card-bg: #1e293b;
            --text: #f8fafc;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg);
            color: var(--text);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        .container {
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        h1 {
            margin-bottom: 1.5rem;
            font-weight: 600;
        }

        button {
            background-color: var(--primary);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            font-size: 1.1rem;
            font-weight: 600;
            border-radius: 0.5rem;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        button:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }

        button:active {
            transform: translateY(0);
        }
    </style>
</head>

<body>
    <div id="app"></div>

    <!-- Load SolidJS UMD modules from CDN -->
    <script src="https://unpkg.com/solid-umd@1.9.10/dist/solid.min.js"></script>
    <script src="https://unpkg.com/solid-umd@1.9.10/dist/solid-web.min.js"></script>
    <script src="https://unpkg.com/solid-umd@1.9.10/dist/solid-h.min.js"></script>

    <script>
        const { createSignal } = Solid;
        const { render } = SolidWeb;
        const h = SolidH.default || SolidH;

        function Counter() {
            const [count, setCount] = createSignal(0);

            // Using Hyperscript (SolidH)
            return h('div.container', [
                h('h1', 'SolidJS UMD Counter'),
                h('button', {
                    onclick: () => setCount(count() + 1)
                }, [
                    'Count is: ',
                    () => count()
                ])
            ]);
        }

        render(() => Counter(), document.getElementById('app'));
    </script>
</body>

</html>
```