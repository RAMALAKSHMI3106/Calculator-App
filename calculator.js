const d=document.getElementById("d");
function append(input){
    d.value+=input;
}

function calculate(){
    try{
    d.value=eval(d.value);
    }
    catch(error){
        d.value="Error";
    }
}

function clear_ac(){
    d.value="";
}

function delete_last(){
    
    d.value=d.value.slice(0, -1);
}

