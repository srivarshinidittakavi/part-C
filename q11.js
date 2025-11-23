function createWallet(){
    let balance=0;
    return{
        addMoney:function(amount){
            balance+=amount;
            
        },
        checkBalance:function(){
            console.log("Balance:",balance);
            return balance;
        }
    };
}
let myWallet = createWallet();
myWallet.addMoney(500);
myWallet.addMoney(200);
myWallet.checkBalance();  // should show 700
