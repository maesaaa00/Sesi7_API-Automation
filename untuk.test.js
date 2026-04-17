import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";
import schema_getuser, { schema_createuser } from "../reqres/reqresSchema.js";

describe("API Test Pertemuan 6", function () {
    const baseURL = "https://reqres.in/";

    // TEST CASE GET
    it("READ - Get List User", async function () {
        const response = await fetch(`${baseURL}api/users?page=2`, {
            headers: { "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00" },
            method: "GET",
        });

        expect(response.status).to.equal(200);

        const hasil = await response.json();

          console.log("GET RESPONSE:");
          console.log(hasil);

        // validasi field
        expect(hasil.data[0].email).to.exist;

        // validasi schema
        const ajv = new Ajv();
        const validate = ajv.compile(schema_getuser);
        const valid = validate(hasil);

        expect(valid, "validasi schema ajv ada yang salah").to.be.true;
    });

    // TEST CASE POST
    it("CREATE - Create User Baru", async function () {
        const newPost = {
            name: "morpheus",
            job: "leader",
        };

        const response = await fetch(`${baseURL}api/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json",
            "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00"},
            body: JSON.stringify(newPost),
        });

        const hasil = await response.json();

         console.log("POST RESPONSE:");
          console.log(hasil);

        expect(response.status).to.equal(201);
        expect(hasil.name).to.equal("morpheus");
    });
});