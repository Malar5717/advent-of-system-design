const { IdGenerator, decode } = require("./snowflake.js");

const snowflake = new IdGenerator(0);

for (let i = 0; i < 3; i++) {
  const id = snowflake.nextId();
  console.log({ id: id.toString(), ...decode(id) });
}
