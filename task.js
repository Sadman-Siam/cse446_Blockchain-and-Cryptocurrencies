//importing crypto-js package which is needed for generating hash
const SHA256 = require("crypto-js/sha256");

// create a function that create block. You can assume it as a template like class in OOP which create block from a blueprint
// it takes blockNo, timestamp, userData, previousHash as parameters to create a new single block
function createNewBlock( blockNo, timestamp, userData, previousHash){
    const newBlock = {
        blockNo: blockNo,
        timestamp: timestamp,
        userData: userData,
        previousHash: previousHash,
    }
    newBlock.blockHash = generateHash( newBlock )

    return newBlock
}

// this function takes block object as parameters and create a hash from the content of the provided block object
function generateHash( block ){
    const hash = SHA256( block.blockNo + block.timestamp + block.previousHash + JSON.stringify( block.userData )).toString()
    return hash
}

// creating the genesis block
// genesis block is the very first block of a chain
function createGenesisBlock(){
    const genesis = createNewBlock(0, new Date(), "Genesis block is the first block of a blockchain network", "0");
    return genesis
}

// this function takes a chain network and returns the last block of a the chain
function getTheLatestBlock( chainNetwork ){
    return chainNetwork.blockchain[ chainNetwork.blockchain.length - 1 ];
}

// this function create a sample network of blockchain
// this network holds: a blockchain and a miningPool where pending block stays to be added into the chain by miners 
function chainNetworkTemplate(){
    const chainNetwork = {
        blockchain: [ createGenesisBlock() ], 
        miningPool: []
    }
    return chainNetwork
} 

// this function will create an account and return the account details
// Here an account holds the address and balance
function createUserAccount( userAddress ){
    const address = userAddress
    const balance = 100
    return { address, balance }
}

// this function takes miner and chainNetwork info and start mining block
// returns a Promise so we can "await" the 3-second mining delay in Step 9!
function mine( miner, chainNetwork ){
    console.log(`**************************************************************** *************************** Mining Started **********************
                ****************************************************************`)
    
    return new Promise((resolve) => {
        setTimeout( () => {
            /* ############################################
            **
            ** YOU HAVE TO COMPLETE THIS IN STEP 5
            **
            #################################################*/
            /*TO COMPLETE THIS STEP YOU HAVE TO:
                1) loop through the miningPool of chainNetwork for EACH element. Every loop you will get one Block. Consider this as pending block 
                2) add the blockHash reference of the previous block to the previousHash property of the pending block | Bonus for you: Utilize getTheLatestBlock function
                3) push the pending block into the blockchain property of the chainNetwork
            */  

            // Code here.........
            //miningPoolItems = chainNetwork.miningPool
            //console.log(miningPoolItems[0])
            chainNetwork.miningPool.forEach((miningPoolItem) => {
                previousBlock = getTheLatestBlock(chainNetwork)
                miningPoolItem.previousBlock = previousBlock.blockHash
                chainNetwork.blockchain.push(miningPoolItem)
                miningPoolItem.sender.balance -= 5
                miner.balance += 5
                chainNetwork.miningPool.pop()

            })
            //chainNetwork.miningPool=[]
            
            
            // YOU SHOULD WRITE CODE FOR STEP 5 & later STEP 8 ABOVE THIS LINE

            /*#######################################
            *
            * WRITE CODE FOR STEP 7 FROM BELOW
            *
            * #####################################*/
        
            //  code here for step 7 ...........

            // YOU SHOULD WRITE CODE FOR STEP 5, 7 & 8 ABOVE THIS LINE 
            console.log('******** Blockchain Updated **********')
            checkNetWorkStatus( chainNetwork, appUser, miner )
            
            resolve(); // This tells the program that mining is officially done
        }, 3000)
    });
}

// this function takes userData, sender, chainNetwork info and send the request that came from user(sender) into the mining pool
function sendReqToPool( userData, sender, chainNetwork ){
    /*##############################################################################################
         THIS FUNCTION IS INCOMPLETE. YOU WILL COMPLETE THE FUNCTION IN STEP 3 
            
            - FIRST: Calculate the new block number. 
              (Hint: blockNumber = blockchain length + miningPool length)
               
            - SECOND: Create a new block and store it in a variable called 'newBlock' by calling:
              createNewBlock(blockNo, timestamp, userData, previousHash)
              
              -> For blockNo: pass the blockNumber you just calculated.
              -> For timestamp: pass new Date()
              -> For userData: pass the userData parameter
              -> For previousHash: Look at the createGenesisBlock() function at the top of the file to see what placeholder string it used, and pass that same placeholder here (We will properly link the actual previous hash during the mining process in Step 5!)
              
    ##########################################################################################################################################################################*/

    // Code Here..........
    const blockNo  = chainNetwork.blockchain.length +  chainNetwork.miningPool.length
    //const blockTimestamp = 
    newBlock  = createNewBlock(blockNo, new Date(), userData, "0")
    // YOUR CODE SHOULD BE ABOVE THIS LINE
    const poolData = { newBlock, sender }
    chainNetwork.miningPool.push( poolData )
}

// This function send a request to the pool. For this, user(sender) need a minimal amount of crypto.  
function createTransactionRequest( userData, sender, chainNetwork ){
    if( sender.balance > 5 ){
        // if user has enough balance, can send request to pool so the block can be mined by miners
        sendReqToPool( userData, sender, chainNetwork )
    }
    else{
        // if balance in not sufficient, request will be rejected
        console.log( `User does not have enough balance. Request failed` )
    }
}

// this function takes bracuChainNetwork, appUser, miner as parameters and console/print the current status of the chain, miner and user
function checkNetWorkStatus( bracuChainNetwork, appUser, miner ){
    console.log( JSON.stringify({ bracuChainNetwork, appUser, miner }, null, 4 ))
}

/************************************************************
**************** Function Definition Ends Here **************
*************************************************************/

/****************************************************************
************* Code To Run The Program Starts From Here  ********
*****************************************************************/
// ###########################################################################
//                                                                          ##
// #### NOTE: First open the Lab02 folder in VSCode and Run command: npm i  ##
//                                                                          ##
// ###########################################################################

// To interact with any blockchain we need a network. Therefore, first create a chain network.   
const bracuChainNetwork = chainNetworkTemplate()

// To complete transaction or sending data we need a user account. Therefore, create a user account. 
const appUser = createUserAccount('0x1234') 


// We wrap the lab tasks in an async function so we can use 'await' for the mining delay!
async function startLab() {

    // ****************************************************************
    //                                                               **
    //                  LAB TASK STARTS FROM BELOW                   **
    //                                                               **
    // ****************************************************************

    /*****************************************************************
    ############################ STEP 1 ##############################
    **** CREATE A MINER IN A SIMILAR WAY THAT WE CREATED appUser *****
    #################################################################*/
    
    // Create a miner from here:
    
    // code here........
    const minerUser = createUserAccount('0x5678')
    // Your code should be above this line

    // creating student data for the first transaction
    const firstStudentData =  {
        studentID: "11111111",
        cgpa: '3.5'
    }

    /**##############################################################################################
    **************************************** STEP 2 *************************************************
    **
    ** CREATE YOUR FIRST TRANSACTION REQUEST BY CALLING THE createTransactionRequest FUNCTION *****
    **
    ################################################################################################*/
    
    // code here........
    
    createTransactionRequest(firstStudentData, appUser, bracuChainNetwork)
    //  Code for createTransactionRequest function call should be above this line


    /**###########################################################################################################################
    **************************************** STEP 3 ******************************************************************************
    **
    ** NOW GO UP AND CHECK THE createTransactionRequest FUNCTION WHICH CALLS ANOTHER FUNCTION NAME: sendReqToPool.
    ** CURRENTLY, sendReqToPool FUNCTION IS INCOMPLETE. YOU HAVE TO COMPLETE THAT FUNCTION **
    **
    #############################################################################################################################*/


    /**##############################################################################################
    **************************************** STEP 4 *************************************************
    **
    *********** NOW CHECK THE NETWORK STATUS BY CALLING THE checkNetWorkStatus FUNCTION *************
    **
    ################################################################################################*/
    
    // code here........
    //checkNetWorkStatus(bracuChainNetwork, appUser, minerUser)
    // ################# Code for checkNetWorkStatus function call should be above this line.

    // NOW, RUN THE COMMAND IN YOUR TERMINAL: node task.js 
    // YOU SHOULD HAVE AN ANSWER SIMILAR TO IMAGE_1
    // IF YOU GET A SIMILAR ANSWER, SHOW IT TO YOUR TEACHER ( CP-1 )
    // AFTER SHOWING YOUR TEACHER, REMOVE/COMMENT THE checkNetWorkStatus function call
    //
    //  $$$$$$$$$$$$$$$$$$$$$$$$ CHECKPOINT: 1 $$$$$$$$$$$$$$$$$$$$$$$$


    /**#####################################################################################################
    **************************************** STEP 5 ********************************************************
    **
    ** THE BLOCK IS NOW PENDING IN THE MINING POOL. NOW YOU HAVE TO MINE IT, SO THAT IT CAN BE ADDED IN THE CHAIN.
    ** TO DO THAT, GO UP AND COMPLETE THE FUNCTION CALLED: mine()
    **
    #######################################################################################################*/


    /**#####################################################################################################
    **************************************** STEP 6 ********************************************************
    **
    ** NOW, CALL THE mine FUNCTION BELOW. 
    ** IMPORTANT: Because mining takes 3 seconds, you MUST use the "await" keyword before calling it.
    ** Example: await mine(?, ?);
    ** ** RUN THE PROGRAM USING THE COMMAND: node task.js
    ** YOU SHOULD SEE A RESPONSE LIKE IMAGE_2 IN YOUR TERMINAL
    **
    ** $$$$$$$$$$$$$$$$$$$$$$$$ CHECKPOINT: 2 $$$$$$$$$$$$$$$$$$$$$$$$
    **
    #######################################################################################################*/
    
    // CALL mine FUNCTION BELOW
    //await mine(minerUser, bracuChainNetwork)
    // code here...

    // YOUR FUNCTION CALL SHOULD BE ABOVE THIS LINE


    /**#####################################################################################################
    **************************************** STEP 7 ********************************************************
    **
    ** IN IMAGE_2, YOU CAN SEE THAT THE blockchain OBJECT HAS A NEW BLOCK WHICH IS ALSO AVAILABLE IN THE miningPool. 
    ** THIS HAPPENED BECAUSE IN STEP 6 WE MINED THE NEW BLOCK BUT DIDN'T REMOVE IT FROM miningPool.
    ** THEREFORE, NOW YOU HAVE TO MODIFY THE mine() FUNCTION (UP TOP) SO THAT the miningPool GETS EMPTIED.
    **
    ** NOW, AGAIN RUN task.js FILE IN THE TERMINAL AND YOU SHOULD SEE RESPONSE LIKE IMAGE_3
    **
    ** $$$$$$$$$$$$$$$$$$$$$$$$ CHECKPOINT: 3 $$$$$$$$$$$$$$$$$$$$$$$$
    **
    #######################################################################################################*/


    /**#####################################################################################################
    **************************************** STEP 8 ********************************************************
    **
    ** TILL NOW, YOU HAVE SUCCESSFULLY MINED A NEW BLOCK. BUT NOTICE IMAGE_3: THE BALANCE OF appUser AND miner ARE STILL 100.
    ** WE KNOW THE SENDER PAYS FOR TRANSACTIONS AND THE MINER GETS PAID FOR MINING.
    ** ** MODIFY THE LOOP YOU CREATED IN STEP 5:
    ** INSIDE THAT LOOP, DEDUCT 5 FROM sender(appUser) FOR EACH BLOCK AND ADD 5 TO miner FOR EACH BLOCK.
    ** RUN task.js AND YOU SHOULD SEE appUser balance: 95 and miner balance: 105.
    **
    ** $$$$$$$$$$$$$$$$$$$$$$$$ CHECKPOINT: 4 $$$$$$$$$$$$$$$$$$$$$$$$
    **
    #######################################################################################################*/


    /**#####################################################################################################
    **************************************** STEP 9 ********************************************************
    ** NOW, CREATE TWO MORE BLOCKS (createTransactionRequest) AND MINE THEM (await mine).
    ** YOU WILL SEE SOMETHING LIKE IMAGE_5. SHOW IT TO YOUR TEACHER WHEN YOU ARE DONE.
    */

    //  Your code goes here....
    createTransactionRequest(firstStudentData, appUser, bracuChainNetwork)
    createTransactionRequest(firstStudentData, appUser, bracuChainNetwork)

    await mine(minerUser, bracuChainNetwork)
    /**#####################################################################################################
    ** $$$$$$$$$$$$$$$$$$$$$$$$ CHECKPOINT: 5 $$$$$$$$$$$$$$$$$$$$$$$$
    **
    #######################################################################################################*/

}

// Executes the lab
startLab();
