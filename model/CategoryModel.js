const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const CategoryType = {
    name: {
        type: String,
        enum: ["Men", "Women", "Teens"]
        /* The document requires a type named "teens",
        so it was initially created as ‘teens’ in the previous version;
        however, for consistency with the other categories ('Men' & 'Women'),
        I capitalized it to 'Teens'. */
    } 
}

const CategoryModel = mongoose.model("Category", new Schema(CategoryType));
module.exports = CategoryModel;