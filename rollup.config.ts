import typescript from "@rollup/plugin-typescript";

export default {
    input: "src/index.ts",
    output: [
        {
            file: "dist/upop.umd.js",
            format: "umd",
            name: "upop" // 👈 esto crea window.upop
        },
        {
            file: "dist/upop.es.js",
            format: "es"
        }
    ],
    plugins: [typescript()]
};
