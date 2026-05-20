
function insert_to_Display(data){
        document.querySelector('#display').value += data;
}

function clear_Display(){
    document.querySelector('#display').value = '';
}

function delete_last(){
    const display = document.querySelector('#display');
    display.value = display.value.slice(0 , -1);
}

function result(){
   const display = document.querySelector('#display');
   try {
    display.value = eval(display.value);
   } catch (error) {
    display.value = 'ERRO';
   }
}