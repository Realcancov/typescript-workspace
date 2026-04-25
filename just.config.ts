import { argv, parallel, series, task, tscTask } from "just-scripts";
import {
    BundleTaskParameters,
    bundleTask,
    cleanTask,
    cleanCollateralTask,
    coreLint,
    setupEnvironment,
    STANDARD_CLEAN_PATHS,
    DEFAULT_CLEAN_DIRECTORIES,
    watchTask,
} from "@minecraft/core-build-tasks";
import path from "path";

// Setup env variables
setupEnvironment(path.resolve(__dirname, ".env"));
const bpPath = "BP";
const rpPath = "RP";
const typescriptPath = "typescripts";
const distScriptsPath = "BP/scripts";

// You can use `npm run build:production` to build a "production" build that strips out statements labelled with "dev:".
const isProduction = argv()["production"];

const bundleTaskOptions: BundleTaskParameters = {
    entryPoint: path.join(__dirname, `./${typescriptPath}/main.ts`),
    external: ["@minecraft/server", "@minecraft/server-ui"],
    outfile: path.resolve(__dirname, `./${distScriptsPath}/main.js`),
    minifyWhitespace: false,
    sourcemap: true,
    outputSourcemapPath: path.resolve(__dirname, "./dist/debug"),
    dropLabels: isProduction ? ["dev"] : undefined,
};

// Lint
task("lint", coreLint([`${typescriptPath}/**/*.ts`], argv().fix));

// Build
task("typescript", tscTask());
task("bundle", bundleTask(bundleTaskOptions));
task("build", series("typescript", "bundle"));

// Clean
task("clean-local", cleanTask(DEFAULT_CLEAN_DIRECTORIES));
task("clean-collateral", cleanCollateralTask(STANDARD_CLEAN_PATHS));
task("clean", parallel("clean-local", "clean-collateral"));

// Local Deploy used for deploying local changes directly to output via the bundler. It does a full build and package first just in case.
task(
    "local-deploy",
    watchTask(
        [`${typescriptPath}/**/*.ts`, `${bpPath}/**.{json,lang,png}`, `${rpPath}/**.{json,lang,png}`],
        series("clean-local", "build")
    )
);
