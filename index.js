const express = require('express');
const app = express();
const port = 3000;
app.listen(port);
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const User = require('./models/user');

app.get('/', async (req, res) => {
    res.render('index');
});

app.post('/create', async (req, res) => {
    const { name, email, image } = req.body;
    await User.create({ name, email, image });
    res.redirect('/read');
});

app.get('/read', async (req, res) => {
    const users = await User.find();
    res.render('read', { users });
});

app.get('/delete/:userId', async (req, res) => {
    await User.findOneAndDelete({'_id':req.params.userId});
    res.redirect('/read');
});

app.get('/edit/:userId', async (req, res)=>{
    const user = await User.findOne({'_id': req.params.userId});
    res.render('edit',{user})
})

app.post('/update/:userId', async (req, res)=>{
    let {image, name, email} = req.body;
    await User.findByIdAndUpdate({'_id': req.params.userId}, {image, name, email}, {new:true});
    res.redirect('/read');
})