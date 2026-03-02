let chai = require("chai");
let chaiHttp = require("chai-http");
let server = require("../index");
let userController = require("../controllers/userController");
const expect = require('chai').expect;
const nock = require('nock')

 
chai.should();

chai.use(chaiHttp);

describe('Tasks API', () => {
     
    describe("POST /signup", () => {
        it("It should POST a new task", (done) => {
            const task = {
                firstName: "988512916113",
                lastName: "keycloak 7",
                username: "fdfgfgtt",
                email: "fdgfgtt@gmail.com",
                password: "",
                mobile: "9885129161"
            };

            nock('http://localhost:8080/admin/realms')
                .post('/angular-web/users', task)
                .reply(201, {
                    data:{
                    "statusCode": 201,
                    "message": "User Created successfully"
                    }
                }) 

            chai.request("http://localhost:3000")
                .post("/signup")
                .send(task)
                .end((err, response) => {
                    console.log("response===>", response,err); 
                    done();
                });
        });

    });
});
