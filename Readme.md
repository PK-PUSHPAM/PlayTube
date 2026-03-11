# Here is a step by step guide for building PlayTube..

- ## Step:1:

    - Create a folder where all code are going to written like "PlayTube".

    - Open folder in vscode

- ## Step:2:
    - Run command `npm init`

    - after run command some setup will be shows . 

    - after setup we get an `package.json` file

   - > npm init

- ## Step:3:

    - Create `.env` , `.gitignore` and `Readme.md` files.

        - ### .env :
        
            Stores environment variables — configuration values that your application needs but should not be hard-coded in the source code. This usually includes sensitive or changeable data.
        
            Typical things stored in a `.env`file:
            > Database credentials.  
              API keys  
              Secret tokens  
              App configuration (port, environment mode, etc.)
            
            **example:**

            >DB_HOST=localhost  
            DB_USER=root  
            DB_PASSWORD=123456  
            API_KEY=sk-9x8s7d6  
            PORT=3000
            
            **Important fact:**  
                `.env` files should not be pushed to Git repositories because they contain secrets.
                They are usually added to `.gitignore` in Git.

        - ### .gitignore
            #### Use :

            A `.gitignore` file tells **Git** which files or folders should **not be tracked or uploaded** to the repository.

            #### Where it is Used :
            
            Used in projects managed with **Git** and hosted on platforms like **GitHub** or **GitLab**.

            #### Common Files Ignored
            - `node_modules/` → project dependencies  
            - `.env` → secret keys and configuration  
            - `*.log` → log files  
            - `dist/` or `build/` → compiled output files  

            #### Example
            ```gitignore
            node_modules/
            .env
            *.log
            dist/
            ```
            note:- 
            ```
            1. go to google and search "gitignore generator"
            2. open any one website and serch "node" on it.
            3. take gitignore text from it and paste in your project gitignore file 
            ```

        - ### README.md

            #### Use
            A `README.md` file provides **documentation and information about a project**.  
            It explains what the project is, how to install it, how to use it, and other important details.

            #### Where it is Used
            Commonly used in projects managed with Git and hosted on platforms like GitHub or GitLab.  
            It is usually the **first file people read** when they open a project repository.

            #### What It Usually Contains
            - Project name and description  
            - Installation steps  
            - Usage instructions  
            - Features  
            - Screenshots  
            - Contribution guidelines  
            - License information

            #### Example

            ### My Project

            #### Description
            A simple web application for managing tasks.

            #### Installation
            1. Clone the repository
            2. Install dependencies
            3. Run the project

            #### Usage
            Open the application in your browser and start managing tasks.

    - Create to folders name `public` and `src`.
    - create an another folder inside the `public` folder name `temp`.  
    `temp` will store temperaly image,video etc before uploding it on 3rd party application.

- ## step:4:
    - create some folders and file in `src` folder

        - ### folders :
            ``` 
            1. controllers
            2. db
            3. middlewares
            4. modules
            5. routes
            6. utils
            ```
        - ### files :
            ```
            1. app.js 
            2. constants.s
            3. index.js
            ``` 

- ## step:5:
    - install express or add dependency run cmd
        > `npm i express`

               

    - install nodemon development dependency , run cmd 
        > `npm i -D nodemon`

        note:- `nodemon` use for avoid restart server after changing file.

    - install `.env` dependency ,run cmd
        > npm i dotenv

        note:- after it you can use `.env` file variable by using code `process.env.variable_name` after import `dotenv` .

    after run check `dependency` in `package.json` file