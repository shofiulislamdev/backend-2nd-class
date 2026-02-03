let registrationController = (req, res) => {
    let { username, email, password } = req.body


    let errors = []

    if (!username) {
        errors.push({
            errorType: "username",
            message: "Username Required"
        })
    }

    if (!email) {
        errors.push({
            errorType: "email",
            message: "Email Required"
        })
    }

    if (!password) {
        errors.push({
            errorType: "password",
            message: "Password Required"
        })
    }



    // res.send({
    //     success: errors.length == 0 ? true : false,
    //     message: errors.length == 0 ? "Registration Done" : "Registration Failed",
    //     errors: errors.length == 0 ? null : errors
    // })


    res.status(errors.length == 0 ? 201 : 400).send({
        success: errors.length == 0 ? true : false,
        message: errors.length == 0 ? "Registration Done" : "Registration Failed",
        errors: errors.length == 0 ? null : errors
    })
}

module.exports = {registrationController}