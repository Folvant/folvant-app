const path=require('node:path');
module.exports={apps:[{name:'folvant',cwd:__dirname,script:path.join(__dirname,'server.mjs'),interpreter:process.execPath,node_args:'--env-file-if-exists=.env',instances:1,exec_mode:'fork',autorestart:true,max_memory_restart:'768M',kill_timeout:12000,listen_timeout:15000,time:true,env:{NODE_ENV:'production'}}]};
