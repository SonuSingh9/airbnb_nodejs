const {getDb} = require('../utils/databaseUtils')
const db = require('../utils/databaseUtils');

module.exports = class Home{
    constructor(houseName, price, location, rating, photoUrl, description, id){
        this.houseName = houseName;
        this.price = price;
        this.location = location;
        this.rating = rating;
        this.photoUrl = photoUrl;
        this.description = description;
        this.id = id;
    }
     
    saveAll(){
       const db = getDB();
    }

    static fetchAll(){
        return db.execute('SELECT * FROM homes');
    }

    static findById(homeId, callback){
        return db.execute('SELECT * FROM homes WHERE id = ?', [homeId]);
    }

    static deleteById(homeId, callback){
        return db.execute('DELETE FROM homes WHERE id = ?', [homeId]);   
    }
}