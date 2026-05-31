const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = {
    async signup(req,res) {
       try{
        const { emailAddress,password } = req.body;
        if (!emailAddress || ! password) return res.badRequest({ message : 'Email and password required'});
        const existing = await User.findOne({emailAddress});
        if (existing) return res.badRequest({message : 'User already exists'});

        const hash = await bcrypt.hash(password,10);
        const user = await User.create({emailAddress,password:hash}).fetch();
        
        return res.ok(
            {
                message: 'Signup successful',
                user: {id: user.id, email: user.emailAddress}
            }
            );

       }
       catch(err) {
        sails.log.error(err);
        return res.serverError({message: 'Server error'});
       }
    },
    async signin(req,res){
        try{
            const {emailAddress,password} = req.body;
            if(!emailAddress || !password) return res.badRequest({message : 'Email and password required'});
            const user = await User.findOne({emailAddress});
            if(!user) return res.badRequest({message: 'Invalid email or password'});

            const match = await bcrypt.compare(password,user.password);
            if(!match) return res.badRequest({message:'Invalid password'});

            const token = jwt.sign(
            {id:user.id,emailAddress: user.emailAddress},
            sails.config.custom.jwtSecret,
            {expiresIn:'24h'},
        );
            return res.ok({
                message: 'Signin successful',
                token: token,
                user: {id:user.id,emailAddress:user.emailAddress}});
        }
        catch(err)
        {
            sails.log.error(err);
            return res.serverError({message:'Server error'});
        }
    }
};