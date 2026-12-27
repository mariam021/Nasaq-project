import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '06215bb6c31d5790e0133bec050131ce': {
                        table: 'sys_properties'
                        id: '06215bb6c31d5790e0133bec050131ce'
                    }
                    '1d909b76c31d5790e0133bec05013184': {
                        table: 'sys_properties'
                        id: '1d909b76c31d5790e0133bec05013184'
                    }
                    '21b19bf6c31d5790e0133bec0501311b': {
                        table: 'sys_properties'
                        id: '21b19bf6c31d5790e0133bec0501311b'
                    }
                    '2e02d33ac31d5790e0133bec0501319a': {
                        table: 'sys_properties'
                        id: '2e02d33ac31d5790e0133bec0501319a'
                    }
                    '3149d827c3d91f50eb78961d05013197': {
                        table: 'sys_security_acl'
                        id: '3149d827c3d91f50eb78961d05013197'
                    }
                    '3e22d73ac31d5790e0133bec050131b2': {
                        table: 'sys_properties'
                        id: '3e22d73ac31d5790e0133bec050131b2'
                    }
                    '53a70d67c3115f50eb78961d0501312f': {
                        table: 'sys_security_acl'
                        id: '53a70d67c3115f50eb78961d0501312f'
                    }
                    '57a70d67c3115f50eb78961d0501310f': {
                        table: 'sys_security_acl'
                        id: '57a70d67c3115f50eb78961d0501310f'
                    }
                    '68f1533ac31d5790e0133bec0501314e': {
                        table: 'sys_properties'
                        id: '68f1533ac31d5790e0133bec0501314e'
                    }
                    '737117f6c31d5790e0133bec050131a2': {
                        table: 'sys_properties'
                        id: '737117f6c31d5790e0133bec050131a2'
                    }
                    '7d49d827c3d91f50eb78961d050131c0': {
                        table: 'sys_security_acl'
                        id: '7d49d827c3d91f50eb78961d050131c0'
                    }
                    '81515336c31d5790e0133bec05013143': {
                        table: 'sys_properties'
                        id: '81515336c31d5790e0133bec05013143'
                    }
                    '87a7c967c3115f50eb78961d050131b1': {
                        table: 'sys_security_acl'
                        id: '87a7c967c3115f50eb78961d050131b1'
                    }
                    '8e491c27c3d91f50eb78961d0501312b': {
                        table: 'sys_security_acl'
                        id: '8e491c27c3d91f50eb78961d0501312b'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '7d56a50d536d4efaaae917ffc7074bb7'
                    }
                    cba7c967c3115f50eb78961d0501319a: {
                        table: 'sys_security_acl'
                        id: 'cba7c967c3115f50eb78961d0501319a'
                    }
                    da491c27c3d91f50eb78961d05013171: {
                        table: 'sys_security_acl'
                        id: 'da491c27c3d91f50eb78961d05013171'
                    }
                    edd19ff6c31d5790e0133bec0501311f: {
                        table: 'sys_properties'
                        id: 'edd19ff6c31d5790e0133bec0501311f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '76469ae20d76467ea49d68abd7f886aa'
                    }
                }
                composite: [
                    {
                        table: 'sys_index'
                        id: '088d4377f15f49a2bfbe77b3a658dfe4'
                        key: {
                            logical_table_name: 'x_2226902_nasaq_nsq_entity'
                            col_name_string: 'approval_group'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0952510663bb404fbb46af3f1447e081'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'governorate'
                            value: 'cairo'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0968ba9b83074de7ae8ec9679195bd95'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'permit_validity_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0ea74967c3115f50eb78961d050131e1'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '10fdb622c39d9750eb78961d05013190'
                        key: {
                            name: 'x_2226902_nasaq.admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12e498d120204b7fa9812e2d66b29443'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'governorate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '16591172baab45bea3efa2a5f6175fbe'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'permit_validity_days'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1ba70d67c3115f50eb78961d05013118'
                        key: {
                            sys_security_acl: '57a70d67c3115f50eb78961d0501310f'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1e2f6d560afc4eceb612057875704464'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'user_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1f898d67c3115f50eb78961d0501318a'
                        key: {
                            sys_ui_section: {
                                id: '2aa7c967c3115f50eb78961d0501310f'
                                key: {
                                    name: 'x_2226902_nasaq_nsq_district'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'has_idsc'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20a264e44f02413a8a92d308023d0047'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'covered_districts'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2aa7c967c3115f50eb78961d0501310f'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c02fdd5adf549e7b251e649e5d5694d'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'has_idsc'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2dd429b635074766919e6fac3b06a550'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30235cd1ba544d5f8957ffcd9a904b44'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'user_group'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '327f3809e47b4115a68c678f413149d6'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'approver_only'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '339486599fea448d8d592f389f0c201a'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3653a1b4e9a54d46b378e596fb47a679'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'auto_register_presence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36743d32780244299c8048705a5012cd'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'default_depth_order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '394662eb367f4045905a1efe80b9d3f5'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'sys_class_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '476dda8ebe2e40428479b3574b260359'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'approval_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '47a7c967c3115f50eb78961d050131a6'
                        key: {
                            sys_security_acl: 'cba7c967c3115f50eb78961d0501319a'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52e8a904b2dd4eb0bbf8d76dc1f95205'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            value: 'district'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '580528434532416bb672f6403c28b2b1'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            value: 'idsc'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '58fdb622c39d9750eb78961d0501319c'
                        key: {
                            name: 'x_2226902_nasaq.user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5a491c27c3d91f50eb78961d050131a0'
                        key: {
                            sys_security_acl: 'da491c27c3d91f50eb78961d05013171'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5ba7c967c3115f50eb78961d050131ba'
                        key: {
                            sys_security_acl: '87a7c967c3115f50eb78961d050131b1'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5c499827c3d91f50eb78961d05013165'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '601849a7c3115f50eb78961d05013165'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'governorate'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '646087a1a2244182b41e7f008f2f4a49'
                        key: {
                            logical_table_name: 'x_2226902_nasaq_nsq_entity'
                            col_name_string: 'sys_class_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '65a761f04de84af2a1082283368e2fcb'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            value: 'petroleum'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6926971f183a4385bd5b330bfd2bd7c2'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'approver_only'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6a80c9a459c543ba9cda3f3639d8a6e5'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '73c39fd05eba485fb7925d1dc1ea224f'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '75046b2bfcb84513a14ed5fa3f4c0420'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            value: 'eaaf'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '75cc9f1312bd456ea8f546aae2d53d87'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7949d827c3d91f50eb78961d050131b4'
                        key: {
                            sys_security_acl: '3149d827c3d91f50eb78961d05013197'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d2164c00dcd4ae28e8d3070794dae4f'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'covered_districts'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '804057393fde412688ab23bb9aa3220b'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '81d5123000604d36a0a7e80b56763df5'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            value: 'utility'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8649d827c3d91f50eb78961d050131ca'
                        key: {
                            sys_security_acl: '7d49d827c3d91f50eb78961d050131c0'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8660fa9b67cd4bd2a2c65a082bc97749'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8b6d582fc3d91f50eb78961d050131db'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fe7c24f28c14e62a5a48c8da487aa8d'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '92fdbf466c8e4512a714ce61372bacf6'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            value: 'roads'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93898d67c3115f50eb78961d05013189'
                        key: {
                            sys_ui_section: {
                                id: '2aa7c967c3115f50eb78961d0501310f'
                                key: {
                                    name: 'x_2226902_nasaq_nsq_district'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95ac7d1a588e428a9e62403ab28d4258'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'default_depth_order'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96bbcdf8a61b44c4be0af7bb5c8ef125'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97846f7010704d4f9942f82ef3f145dd'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'approval_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b5011a15274445f85d7a2b3bdb52221'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'parent_entity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9b898d67c3115f50eb78961d0501318b'
                        key: {
                            sys_ui_section: {
                                id: '2aa7c967c3115f50eb78961d0501310f'
                                key: {
                                    name: 'x_2226902_nasaq_nsq_district'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'governorate'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c0971f3e1b543c6a6f63c4d4dddb349'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'project_prefix'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '9cf0eab0793e48e6bf9eebf0e468d822'
                        key: {
                            logical_table_name: 'x_2226902_nasaq_nsq_entity'
                            col_name_string: 'user_group'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '9f21ddb50e2f4dc6990e46b647737671'
                        key: {
                            logical_table_name: 'x_2226902_nasaq_nsq_entity'
                            col_name_string: 'entity_code'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a344e2facd3e48c387e8064312411af2'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'governorate'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a636977d17bb43bcb09945b171271e34'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'sys_class_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a86f6359aec3473fb7d07fa6faff2da8'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac9270ae6fb746a99ed9150b71cf1dde'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'auto_register_presence'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'afa70d67c3115f50eb78961d05013169'
                        key: {
                            sys_security_acl: '53a70d67c3115f50eb78961d0501312f'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'c149142fc3991f50eb78961d050131e9'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c68c2bbf31174390b89b470ee0108ba7'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'd4b1add18c3e4fd1a8b1819dbc23bb05'
                        key: {
                            logical_table_name: 'x_2226902_nasaq_nsq_entity'
                            col_name_string: 'parent_entity'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd6491c27c3d91f50eb78961d05013135'
                        key: {
                            sys_security_acl: '8e491c27c3d91f50eb78961d0501312b'
                            sys_user_role: {
                                id: '10fdb622c39d9750eb78961d05013190'
                                key: {
                                    name: 'x_2226902_nasaq.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd894089d43734f9fa1511d7af28ec7ce'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9cb6b351eec473e90110ceea5e7373e'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_code'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc0bf71b2cd94f4bb0e6809a5dadcaa8'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'project_prefix'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6c4b08a7305435db8d9db24eaad90ab'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'parent_entity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f195cc8a6b4b4d41b750f72dbf18ec74'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f3905337fb934b62b9d8b0a0827dbe0c'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'governorate'
                            value: 'giza'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f65a4704e44d45ba895d878942de89e4'
                        key: {
                            name: 'x_2226902_nasaq_nsq_district'
                            element: 'has_idsc'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'febc76f351a04ead83e50ace566f7b81'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'entity_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fec81a1aeed54b26b4bbd544ef29b0db'
                        key: {
                            name: 'x_2226902_nasaq_nsq_entity'
                            element: 'active'
                        }
                    },
                ]
            }
        }
    }
}
