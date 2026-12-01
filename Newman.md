# [Newman](https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/) & CLI Options

## 1. Install

```sh
npm install --save-dev newman
```

```json
{
  "scripts": {
    "newman": "newman"
  }
}
```

## 2. Run Newman

```sh
newman run <collection.json> [options]
```

```sh
newman run -h
```

## 3. [Newman Command Options](https://learning.postman.com/docs/collections/using-newman-cli/newman-options/)

- -d --data
- -e --environment
- -k --insecure
- --folder
- --bail

## 4. [Reporters](https://learning.postman.com/docs/collections/using-newman-cli/newman-built-in-reporters/)

### Built-in Reporters

- cli
- json
- junit
- progress
- emojitrain

  ```sh
  newman run <collection.json> -r cli,json -e <environment.json> -d <test-data.json>
  ```

  ```sh
  npm run newman -- run <collection.json> -r html
  ```

### External Reporters

- html

  ```sh
  npm install --save-dev --legacy-peer-deps newman-reporter-html
  ```

  ```sh
  npm run newman -- run <collection.json> -r html
  ```

- htmlextra

  ```sh
  npm install --save-dev --legacy-peer-deps newman-reporter-htmlextra
  ```

  ```sh
  npm run newman -- run <collection.json> -r htmlextra
  ```
