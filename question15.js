let book = {
    title: 'Things fall apart',
    author: 'chinua achebe',
    result: function (){
        console.log(this.title + ' by ' + this.author);
        
    }
}

book.result()