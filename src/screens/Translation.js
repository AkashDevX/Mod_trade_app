import React, { Component } from 'react';
import { 
    StyleSheet, 
    View, 
    Text ,
    TouchableOpacity,
    NativeModules
} from 'react-native';
import I18n, { getLanguages } from 'react-native-i18n';
import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';
import Modal from "react-native-modal";

import { localstor } from './LocalStore';

import COLOR from '../styles/Color';
import styles from '../styles/Styles';


I18n.fallbacks = true;

// Available languages
I18n.translations = {
  
  'si': require('../translations/si'),
  'ta': require('../translations/ta'),
  'en': require('../translations/en'),
};

//type Props = {};
class Translation extends Component {

    state = {
        isModalVisible: false
    };

    constructor(props) {
        super(props)
    }

    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }


    _btn_si_onPress= () => {
        I18n.locale = 'si'
        this.saveLang(I18n.locale);
        this.props.navigationProps.goBack()
        // this.props.navigationProps.push('MainScreen')
        this.props.navigationProps.push(this.props.navigationProps.state.routeName)
        // this.props.navigationProps.push(this.props.navigationProps.state.routeName, { otherParam: this.props.titleNew });
    }


    _btn_tm_onPress= () => {
      I18n.locale = 'ta'
      this.saveLang(I18n.locale);
      this.props.navigationProps.goBack()
    //   this.props.navigationProps.push('MainScreen')
      this.props.navigationProps.push(this.props.navigationProps.state.routeName)
        // this.props.navigationProps.push(this.props.navigationProps.state.routeName, { otherParam: this.props.titleNew });
    }


    _btn_en_onPress = () => {
        I18n.locale = 'en'
        this.saveLang(I18n.locale);
        this.props.navigationProps.goBack()
        // this.props.navigationProps.push('MainScreen')
        this.props.navigationProps.push(this.props.navigationProps.state.routeName)
        // this.props.navigationProps.push(this.props.navigationProps.state.routeName, { otherParam: this.props.titleNew });

    }

    _toggleModal = () =>
    this.setState({ isModalVisible: !this.state.isModalVisible });
    
    render() {
        return (
            <View style={{ flex: 1 }}>
        <TouchableOpacity style={styles.btn_tran} onPress={this._toggleModal}>
          <Text style={styles.btn_tran_txt}>{I18n.t("language_type")}</Text>
        </TouchableOpacity>
        <Modal isVisible={this.state.isModalVisible}>
          <View style={{ flex: 1 }}>
           <View style={styles.nav_container}>
                 <TouchableOpacity style={styles.btn_tran} onPress={this._btn_en_onPress}>
                    <Text style={styles.btn_tran_txt}>English</Text>
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.btn_tran} onPress={this._btn_si_onPress}>
                     <Text style={styles.btn_tran_txt}>සිංහල</Text>
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.btn_tran} onPress={this._btn_tm_onPress}>
                     <Text style={styles.btn_tran_txt}>தமிழ்</Text>
                 </TouchableOpacity>
             </View>
            <TouchableOpacity style={styles.btn_tran} onPress={this._toggleModal}>
              <Text style={styles.btn_tran_txt}>{I18n.t("cancel")}</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
            // <View style={styles.nav_container}>
            //     <TouchableOpacity style={styles.btn_tran} onPress={this._btn_en_onPress}>
            //         <Text style={styles.btn_tran_txt}>English</Text>
            //     </TouchableOpacity>
            //     <TouchableOpacity style={styles.btn_tran} onPress={this._btn_si_onPress}>
            //         <Text style={styles.btn_tran_txt}>සිංහල</Text>
            //     </TouchableOpacity>
            //     <TouchableOpacity style={styles.btn_tran} onPress={this._btn_tm_onPress}>
            //         <Text style={styles.btn_tran_txt}>தமிழ்</Text>
            //     </TouchableOpacity>
            // </View>
        );
    }
}

export default Translation
