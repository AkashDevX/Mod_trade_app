import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import React, { Component } from 'react';

import { APIUrl } from '../api/APIUrl';
import I18n from 'react-native-i18n';
import { localstor } from '../screens/LocalStore';
import styles from "../styles/Styles";

export default class CustomSlideBar extends Component {
    constructor(props) {
        super(props);
        this.state = {
            uniqueValue: 0,
            sale_show: false,
            buy_show: false,
            Token: null,
            isLoading: true,
            Islogin: false,
            ai_show: false,
            ProfileDetails: { 'reg_user': { regno: '' }, 'ai_user': {} }
        }
        this.about = [
            {
                // navOptionThumb: 'search',
                navOptionThumb: require("../assets/about.png"),
                navOptionName: "about",
                screenToNavigate: "About"
            }
        ];
        this.profile = [
            {
                // navOptionThumb: 'search',
                navOptionThumb: require("../assets/profile.jpg"),
                navOptionName: "profile",
                screenToNavigate: "Main"
            }
        ];
        this.items = [
            {
                // navOptionThumb: 'search',
                navOptionThumb: require("../assets/search.png"),
                navOptionName: "search_adv",
                screenToNavigate: "Main"
            },
            {
                navOptionThumb: require("../assets/myad.png"),
                navOptionName: "my_adv",
                screenToNavigate: "my_ad"
            }
        ];
        this.items_sale = [
            {
                navOptionThumb: require("../assets/cow.png"),
                navOptionName: "cattle",
                screenToNavigate: "S_Ad_Ca"
            },
            {
                navOptionThumb: require("../assets/silage.png"),
                navOptionName: "silage",
                screenToNavigate: "S_Ad_Si"
            },
            {
                navOptionThumb: require("../assets/fodder.png"),
                navOptionName: "fodder",
                screenToNavigate: "S_Ad_Fo"
            },
            {
                navOptionThumb: require("../assets/equ.png"),
                navOptionName: "equ",
                screenToNavigate: "S_Ad_Eq"
            }
        ];
        this.items_buy = [
            {
                navOptionThumb: require("../assets/cow.png"),
                navOptionName: "cattle",
                screenToNavigate: "B_Ad_Ca"
            },
            {
                navOptionThumb: require("../assets/silage.png"),
                navOptionName: "silage",
                screenToNavigate: "B_Ad_Si"
            },
            {
                navOptionThumb: require("../assets/fodder.png"),
                navOptionName: "fodder",
                screenToNavigate: "B_Ad_Fo"
            },
            {
                navOptionThumb: require("../assets/equ.png"),
                navOptionName: "equ",
                screenToNavigate: "B_Ad_Eq"
            }
        ];
        this.items_ai = [
            {
                navOptionThumb: require("../assets/search_ai.png"),
                navOptionName: "search_ai",
                screenToNavigate: "sear_ai"
            },
            {
                navOptionThumb: require("../assets/my_ai.png"),
                navOptionName: "my_ai",
                screenToNavigate: "my_ai"
            }
        ];
        this.logout = [
            {
                navOptionThumb: require("../assets/logout.png"),
                navOptionName: "logout",
                screenToNavigate: "Main"
            }
        ];
    }

    receiveToken() {
        localstor.retrieveItem('userToken').then((result) => {
            if (result !== null) {
                this.setState({ Islogin: true, Token: result });
            } else {
                this.setState({ Islogin: false, Token: null, UserName: '', isLoading: false, ProfileDetails: { 'reg_user': { regno: '' }, 'ai_user': {} } });
            }
        });
    }

    getUserDetails = () => {
        if (this.state.Token !== null) {
            fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/myprofile", {
                headers: {
                    'Authorization': "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }).then((response) => response.json())
                .then((responseJson) => {
                    this.setState({ isLoading: false, ProfileDetails: responseJson.data, UserName: responseJson.data.reg_user.user_shortname });

                }).catch((error) => { }, 5000);
        } else {

        }
    }

    LogOut(e) {
        this.removeToken(e);
    }

    removeToken(e) {
        e.preventDefault();
        localstor.removeItem('userToken');
        this.props.navigation.navigate('S_Ad_Ca'); // only for refresh Main page
        this.props.navigation.navigate('Main');
    }

    // receiveLang() {
    //     localstor.retrieveItem('SelLang').then((result) => {
    //         if (result !== null) {
    //             this.setState({ Lang: result });
    //             I18n.locale = result
    //             //alert(" UserId: " + this.state.UserId);
    //         } else {
    //             this.setState({ Lang: 'en' });
    //             //alert("Not saved");
    //         }
    //     });
    // }
    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.receiveToken();
            this.getUserDetails();
        }, 2000);
    }

    componentWillMount() {
        this.ShowAlertWithDelay();
    }

    componentWillUnmount() {
        this.focusListener.remove();
    }

    componentDidUpdate(prevProps) {
        const { navigation } = this.props;
        const isDrawerOpen = navigation.state.isDrawerOpen;
        if (isDrawerOpen) {
            this.receiveToken();
        }
    }

    componentDidMount() {
        this.ShowAlertWithDelay();
    }

    // onBackPress = () => {
    //     this.props.navigation.push("MainScreen");
    //     return true;
    // };

    render() {
        const { navigate } = this.props.navigation;
        return (
           
            <View style={styles.MainContainer}>

                <ScrollView>
                    <View style={styles.sideMenuContainer}>

                        <View style={{ backgroundColor: 'orange', width: '100%', marginTop: -20 }}>

                            <View style={{ backgroundColor: 'orange', width: '100%', paddingTop: 40 }}>
                                <View></View>
                                <Image
                                    source={require('../assets/mod_splash.png')}
                                    style={styles.sideMenuProfileIcon}
                                    resizeMode='contain'
                                />
                            </View>
                        </View>
                        {/* <Translation /> */}

                        {/* <View
                            style={{
                                width: '100%',
                                backgroundColor: 'orange',
                            }}
                        /> */}

                        {this.state.Islogin ? (

                            this.profile.map((item, key) => (
                                // {this.state.seq_no !== null ? <TouchableOpacity
                                //     style={[styles.AllBtn, { marginTop: 5 }]}
                                //     onPress={this.SubmitFunctionDelete}
                                //   >
                                //     <Text style={styles.btn_txt}>{I18n.t("delete")}</Text>
                                //   </TouchableOpacity> : null}

                                <TouchableOpacity
                                    onPress={() =>
                                        navigate("MyProfile", {
                                            Details: this.state.ProfileDetails
                                        })
                                    }>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: '5%', marginLeft: '0%' }}>
                                            <Image
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                            }}
                                        >
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))
                        ) : null}

                        <View style={{ width: '100%' }}>
                            {this.items.map((item, key) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        global.currentScreenIndex = key;
                                        this.props.navigation.navigate(item.screenToNavigate, { title: "hihihi" });
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: '5%', marginLeft: '7%' }}>
                                            {/* <Icon name={item.navOptionThumb} size={25} color="#808080" /> */}
                                            <Image
                                                // source={require('../assets/cow.png')}
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                            }}
                                        >
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}

                        </View>

                        <View style={{ width: '100%' }}>
                            <TouchableOpacity onPress={() => this.setState(sale_show => ({ sale_show: !this.state.sale_show }))}>
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingTop: 10,
                                    paddingBottom: 10,
                                    // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                }}>


                                    <View style={{ marginRight: '5%', marginLeft: '7%', width: '10%' }}>
                                        <Image
                                            source={require('../assets/sale.png')}
                                        // source={item.navOptionThumb}
                                        />
                                    </View>
                                    <Text
                                        style={{
                                            fontSize: 15,
                                            width: '65%'
                                            // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                        }}
                                    >
                                        {I18n.t("sale_adv")}
                                    </Text>
                                    {this.state.sale_show == false ? <Image
                                        style={{
                                            justifyContent: "flex-end", width: '6%'
                                        }}
                                        source={require('../assets/down-arrow.png')}
                                    // source={item.navOptionThumb}
                                    /> : <Image
                                            style={{
                                                justifyContent: "flex-end", width: '6%'
                                            }}
                                            source={require('../assets/up-arrow.png')}
                                        // source={item.navOptionThumb}
                                        />}
                                </View>
                            </TouchableOpacity>
                        </View>

                        {this.state.sale_show == true ? <View style={{ width: '100%' }}>
                            {this.items_sale.map((item, key) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        global.currentScreenIndex = key;
                                        this.props.navigation.navigate(item.screenToNavigate);
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: 15, marginLeft: 50 }}>
                                            {/* <Icon name={item.navOptionThumb} size={25} color="#808080" /> */}
                                            <Image
                                                // source={require('../assets/cow.png')}
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                            }}
                                        >
                                            {/* {item.navOptionName} */}
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                            : null}

                        <View style={{ width: '100%' }}>
                            <TouchableOpacity onPress={() => this.setState(buy_show => ({ buy_show: !this.state.buy_show }))}>
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingTop: 10,
                                    paddingBottom: 10,
                                    // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                }}>


                                    <View style={{ marginRight: '5%', marginLeft: '7%', width: '10%' }}>
                                        <Image
                                            source={require('../assets/buy.png')}
                                        // source={item.navOptionThumb}
                                        />
                                    </View>
                                    <Text
                                        style={{
                                            fontSize: 15,
                                            width: '65%'
                                            // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                        }}
                                    >
                                        {I18n.t("buy_adv")}
                                    </Text>
                                    {this.state.buy_show == false ? <Image
                                        style={{
                                            justifyContent: "flex-end", width: '6%'
                                        }}
                                        source={require('../assets/down-arrow.png')}
                                    // source={item.navOptionThumb}
                                    /> : <Image
                                            style={{
                                                justifyContent: "flex-end", width: '6%'
                                            }}
                                            source={require('../assets/up-arrow.png')}
                                        // source={item.navOptionThumb}
                                        />}
                                </View>
                            </TouchableOpacity>
                        </View>

                        {this.state.buy_show == true ? <View style={{ width: '100%' }}>
                            {this.items_buy.map((item, key) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        global.currentScreenIndex = key;
                                        this.props.navigation.navigate(item.screenToNavigate);
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: 15, marginLeft: 50 }}>
                                            {/* <Icon name={item.navOptionThumb} size={25} color="#808080" /> */}
                                            <Image
                                                // source={require('../assets/cow.png')}
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                            }}
                                        >
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View> : null}

                        <View style={{ width: '100%' }}>
                            <TouchableOpacity onPress={() => this.setState(ai_show => ({ ai_show: !this.state.ai_show }))}>
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingTop: 10,
                                    paddingBottom: 10,
                                    // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                }}>


                                    <View style={{ marginRight: '5%', marginLeft: '7%', width: '10%' }}>
                                        <Image
                                            source={require('../assets/ai_adv.png')}
                                        // source={item.navOptionThumb}
                                        />
                                    </View>
                                    <Text
                                        style={{
                                            fontSize: 15,
                                            width: '65%'
                                            // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                        }}
                                    >
                                        {I18n.t("ai_ser_pro")}
                                    </Text>
                                    {this.state.ai_show == false ? <Image
                                        style={{
                                            justifyContent: "flex-end", width: '6%'
                                        }}
                                        source={require('../assets/down-arrow.png')}
                                    // source={item.navOptionThumb}
                                    /> : <Image
                                            style={{
                                                justifyContent: "flex-end", width: '6%',
                                            }}
                                            source={require('../assets/up-arrow.png')}
                                        // source={item.navOptionThumb}
                                        />}
                                </View>
                            </TouchableOpacity>
                        </View>

                        {this.state.ai_show == true ? <View style={{ width: '100%' }}>
                            {this.items_ai.map((item, key) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        global.currentScreenIndex = key;
                                        this.props.navigation.navigate(item.screenToNavigate);
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: 15, marginLeft: 50 }}>
                                            {/* <Icon name={item.navOptionThumb} size={25} color="#808080" /> */}
                                            <Image
                                                // source={require('../assets/cow.png')}
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                            }}
                                        >
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View> : null}
                        <View style={{ width: '100%' }}>
                            {this.about.map((item, key) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        global.currentScreenIndex = key;
                                        this.props.navigation.navigate(item.screenToNavigate);
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: '5%', marginLeft: '7%', width: '10%' }}>
                                            {/* <Icon name={item.navOptionThumb} size={25} color="#808080" /> */}
                                            <Image
                                                // source={require('../assets/cow.png')}
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                width: '65%'
                                                // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                            }}
                                        >
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                        {this.state.Islogin ? (

                            this.logout.map((item, key) => (

                                <TouchableOpacity
                                    onPress={e => {
                                        this.removeToken(e);
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            paddingTop: 10,
                                            paddingBottom: 10,
                                            // backgroundColor: global.currentScreenIndex === key ? '#e0dbdb' : '#ffffff',
                                        }}
                                        key={key}>
                                        <View style={{ marginRight: '5%', marginLeft: '7%' }}>
                                            {/* <Icon name={item.navOptionThumb} size={25} color="#808080" /> */}
                                            <Image
                                                // source={require('../assets/cow.png')}
                                                source={item.navOptionThumb}
                                            />
                                        </View>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                // color: global.currentScreenIndex === key ? 'orange' : 'black',
                                            }}
                                        >
                                            {I18n.t(item.navOptionName)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))
                        ) : null}

                    </View>
                </ScrollView>

                <View style={styles.footerContainer}>
                    <Text style={{ fontSize: 15, alignSelf: 'center', color: '#A9A9A9' }}>1.11.0</Text>
                    <Text style={{ fontSize: 15, alignSelf: 'center', color: '#A9A9A9' }}>Developed by Cyber Concepts</Text>
                </View>
            </View>
           
        );
    }
}