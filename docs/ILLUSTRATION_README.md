# Illustration component (SVG + GSAP draw animation)

Files added:

- `src/components/Illustration.jsx` — React component that renders your SVG and animates its paths using GSAP.
- `src/components/Illustration.css` — minimal styles for the component (responsive sizing).
- `package.json` — dependency `gsap` added.

How to use

1. Install dependencies:

```powershell
npm install
```

2. Import and use the component in your app (e.g., `App.jsx`):

```jsx
import Illustration from './components/Illustration';

function App(){
  return (
    <div style={{width:'100%', height:'100vh'}}>
      <Illustration />
    </div>
  );
}

export default App;
```

Notes and tips

- The component uses the `getTotalLength()` technique with `strokeDasharray`/`strokeDashoffset` to mimic DrawSVG behavior (no paid plugin needed).
- The provided component includes the first path and a comment where you should paste the full SVG content you supplied.
- If your SVG is very large you can also import it as a separate `.svg` file and `fetch` it or inline it via an SVG loader, but in React inlining keeps direct DOM access easy for path-length animation.
- You can tweak the timeline durations and staggers inside `Illustration.jsx`.

Troubleshooting

- If animation doesn't run, ensure `gsap` is installed and your component is mounted (check React devtools). If paths are not drawing, inspect elements to ensure `path.getTotalLength()` returns values (some elements like groups/rects may not support it).
