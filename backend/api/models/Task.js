module.exports = {
    attributes:
    {
        title:
        {
            type:'string',
            required:true
        },
        userId:
        {
            type:'ref',
            columnName:'userId'
        }
    },
    timestamps:true

};