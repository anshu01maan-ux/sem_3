const fs=require('fs');
fs.writeFile(
    'example.txt','Welcome to Full Stack',(err)=>{
        if(err){
            console.log('Error creating file',err);
            return;
        }
        console.log('File created');
    }
)
fs.readFile('example.txt','utf8',(err,data)=>{
    if(err){
        console.log('Error reading file',err);
        return;
    }
}
)
fs.appendFile('exapmle.txt','\nSemester:3',(err)=>{
    if(err){
        console.log('Error updating file',err);
    }
    else{
        console.log('\n3.File updated successfully');
    }
}
)
fs.unlink('temp.txt',(err)=>{
    if(err){
        console.log('Error deleting file',err);
    }
    else{
        console.log('\nFile Deleted Successfully');
    }
}
)