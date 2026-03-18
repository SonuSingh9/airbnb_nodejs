const Home = require('../models/home')

exports.getAddHome = (req, res, next) => {
    res.render('host/editHome', {
        pageTitle: 'Add home to airbnb',
        editing: false
    });
}

exports.getHostHomes = (req, res, next) => {
   Home.fetchAll().then(([registeredHome]) => {
    res.render('host/host-home-list', {
        registeredHome, 
        pageTitle:' Host Homes List'})
    });
}

exports.postAddHome = (req, res, next) => {
     console.log('Home Registeration successful for',req.body)
    const {houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl, description);
    home.saveAll();

    res.redirect('/host/host-home-list');  
}

exports.getEditHome = (req, res, next) => {
    const homeId = req.params.homeId;
    const editing = req.query.editing === "true";

    Home.findById(homeId).then(([homes]) => {
        const home = homes[0];
        if(!home){
            console.log("Home not found for editing");
            return res.redirect("/host/host-home-list")
        }
        console.log(homeId, editing, home)
        res.render('host/editHome', {
            home:home,
            pageTitle: 'Edit your home',
            editing: editing
        });
    })
}

exports.postEditHome = (req, res, next) => {
     console.log('Home Registeration successful for',req.body)
    const {id, houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl, description, id);
    home.saveAll();
    res.redirect('/host/host-home-list');  
}

exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
     console.log('Came to delete',homeId)
     Home.deleteById(homeId).then(() => {
        res.redirect('/host/host-home-list');
         }) .catch(error => {
            console.log("Error while deleting the home", error);
         })
}

