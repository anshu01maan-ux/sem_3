const fs=require("fs").promises;
async function writeFile(){
    try{
        await fs.writeFile("promises.txt","Hello Students");
        console.log("File created and data written successfully");
    }
    catch(error){
        console.log("Error",error);
    }
}
writeFile();
