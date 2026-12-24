import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '7d56a50d536d4efaaae917ffc7074bb7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '76469ae20d76467ea49d68abd7f886aa'
                    }
                }
                composite: [
                    {
                        table: 'sys_user_role'
                        id: '10fdb622c39d9750eb78961d05013190'
                        key: {
                            name: 'x_2226902_nasaq.admin'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '58fdb622c39d9750eb78961d0501319c'
                        key: {
                            name: 'x_2226902_nasaq.user'
                        }
                    },
                ]
            }
        }
    }
}
