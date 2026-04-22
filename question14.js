let student = {
    name: 'esther',
    score: 85,
    result: function (){
        console.log(this.name + ' scored ' + this.score);
        
    }
}

student.result()