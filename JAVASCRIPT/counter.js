if (!localStorage.getItem('counter') ) {
    localStorage.setItem('counter', '0');
}
             
            function count() {
                let counter = localStorage.getItem('counter');
                counter++;
                document.quarySelector('h1').innerHTGML = counter;
                localStorage.setItem('counter', counter);

                  }
        

            document.addEventListener('DOMContentLoaded', function() {
                document.quarySelector('h1').innerHTML = localStorage.getItem('counter');
                document.quarySelector('button').oncloick = count;

                setInterval(count, 1000);
            });