// schema GET
const schema_getuser = {
    type: "object",
    properties: {
        page: { type: "number" },

        data: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    id: { type: "number" },
                    email: { type: "string" }
                },
                required: ["id", "email"]
            }
        }
    },
    required: ["page", "data"]
};

// schema POST
const schema_createuser = {
    type: "object",
    properties: {
        name: { type: "string" },
        job: { type: "string" },
        id: { type: "string" },
        createdAt: { type: "string" }
    },
    required: ["name", "job"]
};

// export
export default schema_getuser;
export { schema_createuser };