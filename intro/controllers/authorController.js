import db from "../db.js"

async function getAuthorById(req,res) {
    const {id} = req.params;

    console.log(db)
    console.log(id)

   try{
        const author = await db.getAuthorById(Number(id));

        if (!author)
        {
            res.status(404).send("Author not found");
            return;
        }

        res.send(`Author Name: ${author.name}`)
   }

   catch(error)
   {
    console.error("Error retriving author", error)
    res.status(500).send("Internal Server Error")
   }
}

export default getAuthorById;