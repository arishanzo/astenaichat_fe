instal be express typescript


npm init -y
npm install express cors node-fetch dotenv
npm install -D typescript ts-node @types/node @types/express
npx tsc --init

lalu ubah file tsconfig copy paste
####
{
   "compilerOptions": {
    "module": "commonjs",
    "target": "es2016",
    "rootDir": "./src",
    "moduleResolution": "node",
    "outDir": "./dist",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
