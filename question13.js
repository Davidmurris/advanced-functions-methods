let user ={
    firstName:'john',
    lastName:'doe',
    fullName : function (){
        console.log(this.firstName + ' ' + this.lastName);
        
    }
}

user.fullName()