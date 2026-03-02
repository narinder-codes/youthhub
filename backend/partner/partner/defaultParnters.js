
const defaultPartners = async (body) => {

    let defaultResponse;
    if(body.link){
        defaultResponse ={
            "statusCode": 200,
            "message": "Request Sent",
            "status": true,
            "redirect_via": 'External Browser',
            "link": body.link
        } 
    }else{
        defaultResponse ={
            "statusCode": 400,
            "message": "Registered Failed",
            "status": false,
            "redirect_via": 'External Browser',
            "link": body.link
        }
    }
    return defaultResponse;
}

module.exports = defaultPartners;