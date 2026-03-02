
const tmi = async (body) => {

    let tmiResponse;
    if(body.link){
        tmiResponse ={
            "statusCode": 200,
            "message": "Registered Successfully",
            "status": true,
            "redirect_via": 'External Browser',
            "link": body.link
        } 
    }else{
        tmiResponse ={
            "statusCode": 400,
            "message": "Registered Failed",
            "status": false,
            "redirect_via": 'External Browser',
            "link": body.link
        }
    }
    return tmiResponse;
}

module.exports = tmi;