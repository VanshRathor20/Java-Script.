// object literals
const user={
    userName:"vansh",
    loginCount:8,
    signedIn:"true",

}
console.log(user.userName) 

//call => one function to another function reference lene k liye .call
//window={this:window}
//node={node:{}}



// classes
class User{
    constructor(userName,email,pass){
        this.userName=userName,
        this.email=email,
        this.pass=pass
    }

    encryptPassowrd(){

    }
}

// Bind
