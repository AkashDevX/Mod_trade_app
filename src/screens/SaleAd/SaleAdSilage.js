import { Alert, BackHandler, Image, Keyboard, KeyboardAvoidingView, NativeModules, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { Component } from "react";

import { APIUrl } from '../../api/APIUrl';
import ActionSheet from 'react-native-actionsheet';
import COLOR from "../../styles/Color";
import CheckBox from '@react-native-community/checkbox';
import I18n from "react-native-i18n";
import Icon from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import Loader from '../Loader';
import NumberFormat from "react-number-format";
import RNPickerSelect from 'react-native-picker-select';
import { localstor } from '../LocalStore';
import { pickerSelectStyles } from '../../styles/SharedStyles';
import styles from "../../styles/Styles";

var AndroidImagePicker = NativeModules.ImageCropPicker;

class SaleAdSilage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      PickerHolder: { 'product': [{ id: '', value: 'Select' }], 'ad_duration': [{ id: '', value: 'Select' }], 'feed': [{ id: '', value: 'Select' }] },
      checked: false,
      checked1: false,
      checked2: false,
      BarrelsStatus: false,
      BaleStatus: false,
      PolytheneStatus: false,
      Token: null,
      isLoading: true,
      isLogin: false,
      uniqueValue: 0,
      CB: null,
      CB1: null,
      CB2: null,
      per: false,
      Adid_Sil: null,
      row_no: null,
      seq_no: null,
      Ad_type: 'SELLER',
      quan_brl: '',
      no_of_brl: '',
      Price_brl: '',
      quan_bale: '',
      no_of_bale: '',
      Price_bale: '',
      quan_pb: '',
      no_of_pb: '',
      Price_pb: '',
      DaySil: null,
      FeedRow_0_Sil: null,
      FeedRow_1_Sil: null,
      FeedRow_2_Sil: null,
      Pro_Ser_type: 'FEED_SIL',
      Comments: '',
      Lang: null,
      Ad_Title: null,
      img_key:0,
      imgcont_upld:0,
      imgcont_up_:null,
      images_up: null,
      ImageSource: null,
      img_up: null,
      Img_type: 'image/png'
    };
  }

  saveFeedRow_0_Sil(FeedRow_0_Sil) {
    localstor.saveItem("FeedRow_0_Sil", FeedRow_0_Sil);
  }
  saveFeedRow_1_Sil(FeedRow_1_Sil) {
    localstor.saveItem("FeedRow_1_Sil", FeedRow_1_Sil);
  }
  saveFeedRow_2_Sil(FeedRow_2_Sil) {
    localstor.saveItem("FeedRow_2_Sil", FeedRow_2_Sil);
  }
  saveAdid_Sil(Adid_Sil) {
    localstor.saveItem("Adid_Sil", Adid_Sil);
  }
  saveRowNoSil(RowNoSil) {
    localstor.saveItem("RowNoSil", RowNoSil);
  }
  saveSeqNoSil(SeqNoSil) {
    localstor.saveItem("SeqNoSil", SeqNoSil);
  }
  saveDaySil(DaySil) {
    localstor.saveItem("DaySil", DaySil);
  }
  saveTitleSil(TitleSil) {
    localstor.saveItem("TitleSil", TitleSil);
  }
  saveLang(Sellang) {
    localstor.saveItem('SelLang', Sellang);
  }

  receiveFeedRow_0_Sil() {
    localstor.retrieveItem("FeedRow_0_Sil").then(result => {
      if (result !== null) {
        this.setState({ FeedRow_0_Sil: result });
      } else {
      }
    });
  }
  receiveTitleSil() {
    localstor.retrieveItem("TitleSil").then(result => {
      if (result !== null) {
        this.setState({ Ad_Title: result });
      } else {
      }
    });
  }
  receiveFeedRow_1_Sil() {
    localstor.retrieveItem("FeedRow_1_Sil").then(result => {
      if (result !== null) {
        this.setState({ FeedRow_1_Sil: result });
      } else {
      }
    });
  }
  receiveFeedRow_2_Sil() {
    localstor.retrieveItem("FeedRow_2_Sil").then(result => {
      if (result !== null) {
        this.setState({ FeedRow_2_Sil: result });
      } else {
      }
    });
  }
  receiveDaySil() {
    localstor.retrieveItem("DaySil").then(result => {
      if (result !== null) {
        this.setState({ DaySil: result });
      } else {
      }
    });
  }
  receiveAdid_Sil() {
    localstor.retrieveItem("Adid_Sil").then(result => {
      if (result !== null) {
        this.setState({ Adid_Sil: result });
      } else {
        this.setState({ Adid_Sil: null });
      }
    });
  }
  receiveRowNoSil() {
    localstor.retrieveItem("RowNoSil").then(result => {
      if (result !== null) {
        this.setState({ row_no: result });
      } else {
      }
    });
  }
  receiveSeqNoSil() {
    localstor.retrieveItem("SeqNoSil").then(result => {
      this.setState({ seq_no: result });
      // if (result !== null) {
      //   this.setState({ seq_no: result });
      // } else {
      // }
    });
  }
  receiveLang() {
    localstor.retrieveItem('SelLang').then((result) => {
      if (result !== null) {
        this.setState({ Lang: result });
        I18n.locale = result;
        this.saveLang(result);
      } else {
        this.setState({ Lang: 'en' });
      }
    });
  }

  removeFeedRow_0_Sil(e) {
    e.preventDefault();
    localstor.removeItem('FeedRow_0_Sil');
  }
  removeTitleSil(e) {
    e.preventDefault();
    localstor.removeItem('TitleSil');
  }
  removeFeedRow_1_Sil(e) {
    e.preventDefault();
    localstor.removeItem('FeedRow_1_Sil');
  }
  removeFeedRow_2_Sil(e) {
    e.preventDefault();
    localstor.removeItem('FeedRow_2_Sil');
  }
  removeDaySil(e) {
    e.preventDefault();
    localstor.removeItem('DaySil');
  }
  removeAdid_Sil(e) {
    e.preventDefault();
    localstor.removeItem('Adid_Sil');
  }
  removeRowNoSil(e) {
    e.preventDefault();
    localstor.removeItem('RowNoSil');
  }
  removeSeqNoSil(e) {
    e.preventDefault();
    localstor.removeItem('SeqNoSil');
  }

  getPickerElement = () => {

    if (this.state.Token !== null) {

      fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_feed_ad", {
        headers: {
          Authorization: "Bearer" + " " + this.state.Token,
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      }).then((response) => response.json())
        .then((responseJson) => {
          this.setState({ isLoading: false, PickerHolder: responseJson.data });
        }).catch((error) => {
          console.error(error);
        }, 5000);
    }
    else {
      this.props.navigation.navigate('Login');
    }
  }
  null
  SubmitFunctionYes = () => {

    const { Ad_type } = this.state;
    const { DaySil } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Adid_Sil } = this.state;
    const { feedType } = this.state;
    const { Comments } = this.state;
    const { CB } = this.state;
    const { CB1 } = this.state;
    const { CB2 } = this.state;
    const { quan_brl } = this.state;
    const { no_of_brl } = this.state;
    const { Price_brl } = this.state;
    const { quan_bale } = this.state;
    const { no_of_bale } = this.state;
    const { Price_bale } = this.state;
    const { quan_pb } = this.state;
    const { no_of_pb } = this.state;
    const { Price_pb } = this.state;
    const { Ad_Title } = this.state;
    const { images_up } = this.state;
    let a = [];
    const adID = Adid_Sil ? Adid_Sil : ''

    if (CB !== null) {
      a.push({
        pack_type: CB,
        qty_kg: quan_brl,
        no_of_packs: no_of_brl,
        price_per_kg: Price_brl
      });
    }

    if (CB1 !== null) {
      a.push({
        pack_type: CB1,
        qty_kg: quan_bale,
        no_of_packs: no_of_bale,
        price_per_kg: Price_bale
      });
    }

    if (CB2 !== null) {
      a.push({
        pack_type: CB2,
        qty_kg: quan_pb,
        no_of_packs: no_of_pb,
        price_per_kg: Price_pb
      });
    }

    if (a.length === 0) {
      this.displayAlert(I18n.t("alrt_pax"));
      return false;
    }

    const form = new FormData();

    form.append('advert_type', Ad_type)
    form.append('advert_duration', DaySil)
    form.append('prodsvc_id', Pro_Ser_type)
    form.append('advert_id', adID)
    form.append('title', Ad_Title)
    form.append('feed_details[feed_type]', feedType)
    form.append('feed_details[comments]', Comments)

    a.forEach(function (obj, i) {
      var keys = Object.keys(obj)
      keys.forEach(function (key) {
        form.append(`feed_details[packaging][${i}][${key}]`, obj[key]);
      });
    });

    if (images_up !== null) {
      var cart = {};
      images_up.map(function (myObj) {
        cart = myObj
        form.append("feed_details[images][]", cart);
      });
    }

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/silafodd_sale_adsave", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "multipart/form-data"
      },
      body: form,
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log(responseJson);
        if (
          responseJson.success == true
        ) {
          this.setState({
          });
          this.saveDaySil(this.state.DaySil);
          this.saveTitleSil(this.state.Ad_Title);
          this.saveAdid_Sil(responseJson.data.advert_id.advert_id);
          this.saveRowNoSil(responseJson.data.feed_sale_row);
          this.saveSeqNoSil(responseJson.data.craetd_feed_seq + 1);
          this.displayAlert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdSilage");
          Keyboard.dismiss();
        } else {
          if (responseJson.errors.advert_type) {
            this.displayAlert(

              responseJson.errors.advert_type.toString()
            );
          } else if (responseJson.errors.advert_duration) {
            this.displayAlert(

              responseJson.errors.advert_duration.toString()
            );
          } else if (responseJson.errors.title) {
            this.displayAlert(

              responseJson.errors.title.toString()
            );
          } else if (responseJson.errors.prodsvc_id) {
            this.displayAlert(

              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.feed_details.feed_type) {
            this.displayAlert(

              responseJson.errors.feed_details.feed_type.toString()
            );
          }
          else if (responseJson.errors.feed_details.packaging) {

            for (let key in responseJson.errors.feed_details.packaging) {

              this.displayAlert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

            }

          }
          else {
            if(images_up.length > 3){

              this.displayAlert(I18n.t("alrt_Image_max"));
               //this.displayAlert("test");
              
              
            }else{

              this.displayAlert(I18n.t("alrt_req_fied"));
            }
          }
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionCreateNew = () => {
    this.props.navigation.goBack();
    this.props.navigation.push('BuyAdCattle');
  }

  SubmitFunctionNo = (e) => {

    const { Ad_type } = this.state;
    const { DaySil } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Adid_Sil } = this.state;
    const { feedType } = this.state;
    const { Comments } = this.state;
    const { CB } = this.state;
    const { CB1 } = this.state;
    const { CB2 } = this.state;
    const { quan_brl } = this.state;
    const { no_of_brl } = this.state;
    const { Price_brl } = this.state;
    const { quan_bale } = this.state;
    const { no_of_bale } = this.state;
    const { Price_bale } = this.state;
    const { quan_pb } = this.state;
    const { no_of_pb } = this.state;
    const { Price_pb } = this.state;
    const { Ad_Title } = this.state;
    const { images_up } = this.state;
    let a = [];
    const adID = Adid_Sil ? Adid_Sil : ''

    if (CB !== null) {
      a.push({
        pack_type: CB,
        qty_kg: quan_brl,
        no_of_packs: no_of_brl,
        price_per_kg: Price_brl
      });
    }
    if (CB1 !== null) {
      a.push({
        pack_type: CB1,
        qty_kg: quan_bale,
        no_of_packs: no_of_bale,
        price_per_kg: Price_bale
      });
    }

    if (CB2 !== null) {
      a.push({
        pack_type: CB2,
        qty_kg: quan_pb,
        no_of_packs: no_of_pb,
        price_per_kg: Price_pb
      });
    }

    if (a.length === 0) {
      this.displayAlert(I18n.t("alrt_pax"));
      return false;
    }

    const form = new FormData();

    form.append('advert_type', Ad_type)
    form.append('advert_duration', DaySil)
    form.append('prodsvc_id', Pro_Ser_type)
    form.append('advert_id', adID)
    form.append('title', Ad_Title)
    form.append('feed_details[feed_type]', feedType)
    form.append('feed_details[comments]', Comments)

    a.forEach(function (obj, i) {
      var keys = Object.keys(obj)
      keys.forEach(function (key) {
        form.append(`feed_details[packaging][${i}][${key}]`, obj[key]);
      });
    });

    if (images_up !== null) {
      var cart = {};
      images_up.map(function (myObj) {
        cart = myObj
        form.append("feed_details[images][]", cart);
      });
    }

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/silafodd_sale_adsave", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "multipart/form-data"
      },

      body: form,
    })
      .then(response => response.json())
      .then(responseJson => {
        if (
          responseJson.success == true
        ) {
          this.setState({
            per: true
          });

          this.removeAdid_Sil(e);
          this.removeSeqNoSil(e);
          this.removeRowNoSil(e);
          this.removeFeedRow_0_Sil(e);
          this.removeFeedRow_1_Sil(e);
          this.removeFeedRow_2_Sil(e);
          this.removeDaySil(e);
          this.removeTitleSil(e);

          this.displayAlert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("MainScreen");
          Keyboard.dismiss();
        } else {
          console.log(responseJson);
          if (responseJson.errors.advert_type) {
            this.displayAlert(

              responseJson.errors.advert_type.toString()
            );
          }
          else if (responseJson.errors.advert_duration) {
            this.displayAlert(

              responseJson.errors.advert_duration.toString()
            );
          } else if (responseJson.errors.title) {
            this.displayAlert(

              responseJson.errors.title.toString()
            );
          } else if (responseJson.errors.prodsvc_id) {
            this.displayAlert(

              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.feed_details.feed_type) {
            this.displayAlert(

              responseJson.errors.feed_details.feed_type.toString()
            );
          }
          else if (responseJson.errors.feed_details.packaging) {

            for (let key in responseJson.errors.feed_details.packaging) {

              this.displayAlert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

            }

          }

          else {
            if(images_up.length > 3){

              this.displayAlert(I18n.t("alrt_Image_max"));
               //this.displayAlert("test");
              
              
            }else{

              this.displayAlert(I18n.t("alrt_req_fied"));
            }
          }
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionPre = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Pro_Ser_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/pre_feed_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sale_row_no: row_no,
        seq_no: seq_no,
        prodsvc_id: Pro_Ser_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {

          console.log(responseJson);
          console.log(responseJson.data.length + " length");
          console.log("legth of pre request : ### " + responseJson.data[0]);
          this.setState({

            feedType: responseJson.data[0].feed_type,
            Comments: responseJson.data[0].comments

          });

          if (responseJson.data.length == 1) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();
            }

            else if (responseJson.data[0].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[0].packaging,
                quan_bale: responseJson.data[0].qty_kg,
                no_of_bale: responseJson.data[0].no_of_packs.toString(),
                Price_bale: responseJson.data[0].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true

              });
              this.saveFeedRow_1_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();
            }

            else if (responseJson.data[0].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[0].packaging,
                quan_pb: responseJson.data[0].qty_kg,
                no_of_pb: responseJson.data[0].no_of_packs.toString(),
                Price_pb: responseJson.data[0].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
            }
          }
          else if (responseJson.data.length == 2) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();

              if (responseJson.data[1].packaging == 'BAL') {
                this.setState({
                  CB1: responseJson.data[1].packaging,
                  quan_bale: responseJson.data[1].qty_kg,
                  no_of_bale: responseJson.data[1].no_of_packs.toString(),
                  Price_bale: responseJson.data[0].price_per_kg.toString(),
                  checked1: true,
                  BaleStatus: true
                });
                this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_1_Sil();
                this.saveFeedRow_2_Sil(0);
                this.receiveFeedRow_2_Sil();
              }
              else {
                this.setState({
                  CB2: responseJson.data[1].packaging,
                  quan_pb: responseJson.data[1].qty_kg,
                  no_of_pb: responseJson.data[1].no_of_packs.toString(),
                  Price_pb: responseJson.data[0].price_per_kg.toString(),
                  checked2: true,
                  PolytheneStatus: true

                });
                this.saveFeedRow_2_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_2_Sil();
                this.saveFeedRow_1_Sil(0);
                this.receiveFeedRow_1_Sil();
              }
            }

            else if (responseJson.data[0].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[0].packaging,
                quan_bale: responseJson.data[0].qty_kg,
                no_of_bale: responseJson.data[0].no_of_packs.toString(),
                Price_bale: responseJson.data[0].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true
              });
              this.saveFeedRow_1_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();

              if (responseJson.data[1].packaging == 'PB') {
                this.setState({
                  CB2: responseJson.data[1].packaging,
                  quan_pb: responseJson.data[1].qty_kg,
                  no_of_pb: responseJson.data[1].no_of_packs.toString(),
                  Price_pb: responseJson.data[0].price_per_kg.toString(),
                  checked2: true,
                  PolytheneStatus: true

                });
                this.saveFeedRow_2_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_2_Sil();
                this.saveFeedRow_0_Sil(0);
                this.receiveFeedRow_0_Sil();
              }
              else {
                this.setState({
                  CB: responseJson.data[1].packaging,
                  quan_brl: responseJson.data[1].qty_kg,
                  no_of_brl: responseJson.data[1].no_of_packs.toString(),
                  Price_brl: responseJson.data[0].price_per_kg.toString(),
                  checked: true,
                  BarrelsStatus: true

                });
                this.saveFeedRow_0_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_0_Sil();
                this.saveFeedRow_2_Sil(0);
                this.receiveFeedRow_2_Sil();
              }
            }
            if (responseJson.data[0].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[0].packaging,
                quan_pb: responseJson.data[0].qty_kg,
                no_of_pb: responseJson.data[0].no_of_packs.toString(),
                Price_pb: responseJson.data[0].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();

              if (responseJson.data[1].packaging == 'BAL') {
                this.setState({
                  CB1: responseJson.data[1].packaging,
                  quan_bale: responseJson.data[1].qty_kg,
                  no_of_bale: responseJson.data[1].no_of_packs.toString(),
                  Price_bale: responseJson.data[0].price_per_kg.toString(),
                  checked1: true,
                  BaleStatus: true
                });
                this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_1_Sil();
                this.saveFeedRow_0_Sil(0);
                this.receiveFeedRow_0_Sil();
              }
              else {
                this.setState({
                  CB: responseJson.data[1].packaging,
                  quan_brl: responseJson.data[1].qty_kg,
                  no_of_brl: responseJson.data[1].no_of_packs.toString(),
                  Price_brl: responseJson.data[0].price_per_kg.toString(),
                  checked: true,
                  BarrelsStatus: true

                });
                this.saveFeedRow_0_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_0_Sil();
                this.saveFeedRow_1_Sil(0);
                this.receiveFeedRow_1_Sil();
              }
            }


          }

          else if (responseJson.data.length == 3) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true,

                // edited one 
                CB1: responseJson.data[1].packaging,
                quan_bale: responseJson.data[1].qty_kg,
                no_of_bale: responseJson.data[1].no_of_packs.toString(),
                Price_bale: responseJson.data[1].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true,
                CB2: responseJson.data[2].packaging,
                quan_pb: responseJson.data[2].qty_kg,
                no_of_pb: responseJson.data[2].no_of_packs.toString(),
                Price_pb: responseJson.data[2].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
            }
            if (responseJson.data[1].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[1].packaging,
                quan_bale: responseJson.data[1].qty_kg,
                no_of_bale: responseJson.data[1].no_of_packs.toString(),
                Price_bale: responseJson.data[1].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true

              });
              this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
            }
            if (responseJson.data[2].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[2].packaging,
                quan_pb: responseJson.data[2].qty_kg,
                no_of_pb: responseJson.data[2].no_of_packs.toString(),
                Price_pb: responseJson.data[2].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[2].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
            }

          }
          this.displayAlert(responseJson.message);

          this.saveSeqNoSil(responseJson.data[0].seq_no);
          this.receiveSeqNoSil();
          Keyboard.dismiss();
        } else {
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionNxt = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Pro_Ser_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_feed_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sale_row_no: row_no,
        seq_no: seq_no,
        prodsvc_id: Pro_Ser_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {

          console.log(responseJson);
          console.log(responseJson.data.length + " length");
          this.setState({

            feedType: responseJson.data[0].feed_type,
            Comments: responseJson.data[0].comments

          });

          if (responseJson.data.length == 1) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();
            }

            else if (responseJson.data[0].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[0].packaging,
                quan_bale: responseJson.data[0].qty_kg,
                no_of_bale: responseJson.data[0].no_of_packs.toString(),
                Price_bale: responseJson.data[0].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true

              });
              this.saveFeedRow_1_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();
            }

            else if (responseJson.data[0].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[0].packaging,
                quan_pb: responseJson.data[0].qty_kg,
                no_of_pb: responseJson.data[0].no_of_packs.toString(),
                Price_pb: responseJson.data[0].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
            }
          }
          else if (responseJson.data.length == 2) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();

              if (responseJson.data[1].packaging == 'BAL') {
                this.setState({
                  CB1: responseJson.data[1].packaging,
                  quan_bale: responseJson.data[1].qty_kg,
                  no_of_bale: responseJson.data[1].no_of_packs.toString(),
                  Price_bale: responseJson.data[0].price_per_kg.toString(),
                  checked1: true,
                  BaleStatus: true
                });
                this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_1_Sil();
                this.saveFeedRow_2_Sil(0);
                this.receiveFeedRow_2_Sil();
              }
              else {
                this.setState({
                  CB2: responseJson.data[1].packaging,
                  quan_pb: responseJson.data[1].qty_kg,
                  no_of_pb: responseJson.data[1].no_of_packs.toString(),
                  Price_pb: responseJson.data[0].price_per_kg.toString(),
                  checked2: true,
                  PolytheneStatus: true

                });
                this.saveFeedRow_2_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_2_Sil();
                this.saveFeedRow_1_Sil(0);
                this.receiveFeedRow_1_Sil();
              }
            }

            else if (responseJson.data[0].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[0].packaging,
                quan_bale: responseJson.data[0].qty_kg,
                no_of_bale: responseJson.data[0].no_of_packs.toString(),
                Price_bale: responseJson.data[0].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true
              });

              this.saveFeedRow_1_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();

              if (responseJson.data[1].packaging == 'PB') {
                this.setState({
                  CB2: responseJson.data[1].packaging,
                  quan_pb: responseJson.data[1].qty_kg,
                  no_of_pb: responseJson.data[1].no_of_packs.toString(),
                  Price_pb: responseJson.data[0].price_per_kg.toString(),
                  checked2: true,
                  PolytheneStatus: true

                });
                this.saveFeedRow_2_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_2_Sil();
                this.saveFeedRow_0_Sil(0);
                this.receiveFeedRow_0_Sil();
              }

              else {
                this.setState({
                  CB: responseJson.data[1].packaging,
                  quan_brl: responseJson.data[1].qty_kg,
                  no_of_brl: responseJson.data[1].no_of_packs.toString(),
                  Price_brl: responseJson.data[0].price_per_kg.toString(),
                  checked: true,
                  BarrelsStatus: true

                });
                this.saveFeedRow_0_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_0_Sil();
                this.saveFeedRow_2_Sil(0);
                this.receiveFeedRow_2_Sil();
              }
            }

            if (responseJson.data[0].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[0].packaging,
                quan_pb: responseJson.data[0].qty_kg,
                no_of_pb: responseJson.data[0].no_of_packs.toString(),
                Price_pb: responseJson.data[0].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();

              if (responseJson.data[1].packaging == 'BAL') {
                this.setState({
                  CB1: responseJson.data[1].packaging,
                  quan_bale: responseJson.data[1].qty_kg,
                  no_of_bale: responseJson.data[1].no_of_packs.toString(),
                  Price_bale: responseJson.data[0].price_per_kg.toString(),
                  checked1: true,
                  BaleStatus: true
                });
                this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_1_Sil();
                this.saveFeedRow_0_Sil(0);
                this.receiveFeedRow_0_Sil();
              }
              else {
                this.setState({
                  CB: responseJson.data[1].packaging,
                  quan_brl: responseJson.data[1].qty_kg,
                  no_of_brl: responseJson.data[1].no_of_packs.toString(),
                  Price_brl: responseJson.data[0].price_per_kg.toString(),
                  checked: true,
                  BarrelsStatus: true

                });
                this.saveFeedRow_0_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_0_Sil();
                this.saveFeedRow_1_Sil(0);
                this.receiveFeedRow_1_Sil();
              }
            }
          }

          else if (responseJson.data.length == 3) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true,

                // edited one 
                CB1: responseJson.data[1].packaging,
                quan_bale: responseJson.data[1].qty_kg,
                no_of_bale: responseJson.data[1].no_of_packs.toString(),
                Price_bale: responseJson.data[1].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true,
                CB2: responseJson.data[2].packaging,
                quan_pb: responseJson.data[2].qty_kg,
                no_of_pb: responseJson.data[2].no_of_packs.toString(),
                Price_pb: responseJson.data[2].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
            }

            if (responseJson.data[1].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[1].packaging,
                quan_bale: responseJson.data[1].qty_kg,
                no_of_bale: responseJson.data[1].no_of_packs.toString(),
                Price_bale: responseJson.data[1].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true

              });
              this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
            }

            if (responseJson.data[2].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[2].packaging,
                quan_pb: responseJson.data[2].qty_kg,
                no_of_pb: responseJson.data[2].no_of_packs.toString(),
                Price_pb: responseJson.data[2].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[2].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
            }

          }

          this.displayAlert(responseJson.message);

          this.saveSeqNoSil(responseJson.data[0].seq_no);
          this.receiveSeqNoSil();
          Keyboard.dismiss();
        }

        else {
          this.saveSeqNoSil(seq_no + 1);
          this.receiveSeqNoSil();
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdSilage");
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionUpdate = () => {

    const { Pro_Ser_type } = this.state;
    const { Ad_type } = this.state;
    const { Adid_Sil } = this.state;
    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { feedType } = this.state;
    const { FeedRow_0_Sil } = this.state;
    const { FeedRow_1_Sil } = this.state;
    const { FeedRow_2_Sil } = this.state;
    const { Comments } = this.state;
    const { CB } = this.state;
    const { CB1 } = this.state;
    const { CB2 } = this.state;
    const { quan_brl } = this.state;
    const { no_of_brl } = this.state;
    const { Price_brl } = this.state;
    const { quan_bale } = this.state;
    const { no_of_bale } = this.state;
    const { Price_bale } = this.state;
    const { quan_pb } = this.state;
    const { no_of_pb } = this.state;
    const { Price_pb } = this.state;
    let a = {};
    let i = 0;

    if (CB !== null) {
      a['r' + i] = {
        feed_row_no: FeedRow_0_Sil,
        pack_type: CB,
        qty_kg: quan_brl,
        no_of_packs: no_of_brl,
        price_per_kg: Price_brl
      };
      i++;
    }

    if (CB1 !== null) {
      a['r' + i] = {
        feed_row_no: FeedRow_1_Sil,
        pack_type: CB1,
        qty_kg: quan_bale,
        no_of_packs: no_of_bale,
        price_per_kg: Price_bale
      };
      i++;
    }

    if (CB2 !== null) {
      a['r' + i] = {
        feed_row_no: FeedRow_2_Sil,
        pack_type: CB2,
        qty_kg: quan_pb,
        no_of_packs: no_of_pb,
        price_per_kg: Price_pb
      };
      i++;
    }


    if (a.r0 == null) {
      this.displayAlert(I18n.t("alrt_pax"));
      return false;
    }

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_feed_sellad", {
      method: "PUT",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        prodsvc_id: Pro_Ser_type,
        advert_id: Adid_Sil,
        sale_row_no: row_no,
        feed_details: {
          seq_no: seq_no,
          feed_type: feedType,
          comments: Comments,
          sold_status: 'A',
          packaging: a
        }
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log("update responce : " + responseJson.success)
        console.log("update responce : " + responseJson.data)
        if (responseJson.success == true) {
          this.displayAlert(responseJson.message);
          this.SubmitFunctionNextForUpdate();
          Keyboard.dismiss();

        }
        else if (responseJson.errors.feed_details.feed_type) {
          this.displayAlert(

            responseJson.errors.feed_details.feed_type.toString()
          );
        }

        else if (responseJson.errors.feed_details.packaging) {

          for (let key in responseJson.errors.feed_details.packaging) {

            this.displayAlert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

          }

        }

        else {
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionNextForUpdate = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Pro_Ser_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_feed_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sale_row_no: row_no,
        seq_no: seq_no,
        prodsvc_id: Pro_Ser_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {

          console.log(responseJson);
          console.log(responseJson.data.length + " length");
          this.setState({

            feedType: responseJson.data[0].feed_type,
            Comments: responseJson.data[0].comments

          });

          if (responseJson.data.length == 1) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false
            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();
            }

            else if (responseJson.data[0].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[0].packaging,
                quan_bale: responseJson.data[0].qty_kg,
                no_of_bale: responseJson.data[0].no_of_packs.toString(),
                Price_bale: responseJson.data[0].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true

              });
              this.saveFeedRow_1_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();
            }

            else if (responseJson.data[0].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[0].packaging,
                quan_pb: responseJson.data[0].qty_kg,
                no_of_pb: responseJson.data[0].no_of_packs.toString(),
                Price_pb: responseJson.data[0].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
            }
          }

          else if (responseJson.data.length == 2) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false

            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();

              if (responseJson.data[1].packaging == 'BAL') {
                this.setState({
                  CB1: responseJson.data[1].packaging,
                  quan_bale: responseJson.data[1].qty_kg,
                  no_of_bale: responseJson.data[1].no_of_packs.toString(),
                  Price_bale: responseJson.data[0].price_per_kg.toString(),
                  checked1: true,
                  BaleStatus: true
                });
                this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_1_Sil();
                this.saveFeedRow_2_Sil(0);
                this.receiveFeedRow_2_Sil();
              }
              else {
                this.setState({
                  CB2: responseJson.data[1].packaging,
                  quan_pb: responseJson.data[1].qty_kg,
                  no_of_pb: responseJson.data[1].no_of_packs.toString(),
                  Price_pb: responseJson.data[0].price_per_kg.toString(),
                  checked2: true,
                  PolytheneStatus: true

                });
                this.saveFeedRow_2_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_2_Sil();
                this.saveFeedRow_1_Sil(0);
                this.receiveFeedRow_1_Sil();
              }
            }

            else if (responseJson.data[0].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[0].packaging,
                quan_bale: responseJson.data[0].qty_kg,
                no_of_bale: responseJson.data[0].no_of_packs.toString(),
                Price_bale: responseJson.data[0].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true
              });
              this.saveFeedRow_1_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_2_Sil(0);
              this.receiveFeedRow_2_Sil();

              if (responseJson.data[1].packaging == 'PB') {
                this.setState({
                  CB2: responseJson.data[1].packaging,
                  quan_pb: responseJson.data[1].qty_kg,
                  no_of_pb: responseJson.data[1].no_of_packs.toString(),
                  Price_pb: responseJson.data[0].price_per_kg.toString(),
                  checked2: true,
                  PolytheneStatus: true

                });
                this.saveFeedRow_2_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_2_Sil();
                this.saveFeedRow_0_Sil(0);
                this.receiveFeedRow_0_Sil();
              }
              else {
                this.setState({
                  CB: responseJson.data[1].packaging,
                  quan_brl: responseJson.data[1].qty_kg,
                  no_of_brl: responseJson.data[1].no_of_packs.toString(),
                  Price_brl: responseJson.data[0].price_per_kg.toString(),
                  checked: true,
                  BarrelsStatus: true

                });
                this.saveFeedRow_0_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_0_Sil();
                this.saveFeedRow_2_Sil(0);
                this.receiveFeedRow_2_Sil();
              }
            }

            if (responseJson.data[0].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[0].packaging,
                quan_pb: responseJson.data[0].qty_kg,
                no_of_pb: responseJson.data[0].no_of_packs.toString(),
                Price_pb: responseJson.data[0].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
              this.saveFeedRow_0_Sil(0);
              this.receiveFeedRow_0_Sil();
              this.saveFeedRow_1_Sil(0);
              this.receiveFeedRow_1_Sil();

              if (responseJson.data[1].packaging == 'BAL') {
                this.setState({
                  CB1: responseJson.data[1].packaging,
                  quan_bale: responseJson.data[1].qty_kg,
                  no_of_bale: responseJson.data[1].no_of_packs.toString(),
                  Price_bale: responseJson.data[0].price_per_kg.toString(),
                  checked1: true,
                  BaleStatus: true
                });
                this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_1_Sil();
                this.saveFeedRow_0_Sil(0);
                this.receiveFeedRow_0_Sil();
              }
              else {
                this.setState({
                  CB: responseJson.data[1].packaging,
                  quan_brl: responseJson.data[1].qty_kg,
                  no_of_brl: responseJson.data[1].no_of_packs.toString(),
                  Price_brl: responseJson.data[0].price_per_kg.toString(),
                  checked: true,
                  BarrelsStatus: true

                });
                this.saveFeedRow_0_Sil(responseJson.data[1].slgsale_feed_rowno);
                this.receiveFeedRow_0_Sil();
                this.saveFeedRow_1_Sil(0);
                this.receiveFeedRow_1_Sil();
              }
            }
          }

          else if (responseJson.data.length == 3) {
            this.setState({
              CB: null,
              quan_brl: null,
              no_of_brl: null,
              Price_brl: null,
              checked: false,
              BarrelsStatus: false,
              CB1: null,
              quan_bale: null,
              no_of_bale: null,
              Price_bale: null,
              checked1: false,
              BaleStatus: false,
              CB2: null,
              quan_pb: null,
              no_of_pb: null,
              Price_pb: null,
              checked2: false,
              PolytheneStatus: false
            });

            if (responseJson.data[0].packaging == 'BRL') {
              this.setState({
                CB: responseJson.data[0].packaging,
                quan_brl: responseJson.data[0].qty_kg,
                no_of_brl: responseJson.data[0].no_of_packs.toString(),
                Price_brl: responseJson.data[0].price_per_kg.toString(),
                checked: true,
                BarrelsStatus: true,

                // edited one 
                CB1: responseJson.data[1].packaging,
                quan_bale: responseJson.data[1].qty_kg,
                no_of_bale: responseJson.data[1].no_of_packs.toString(),
                Price_bale: responseJson.data[1].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true,
                CB2: responseJson.data[2].packaging,
                quan_pb: responseJson.data[2].qty_kg,
                no_of_pb: responseJson.data[2].no_of_packs.toString(),
                Price_pb: responseJson.data[2].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_0_Sil(responseJson.data[0].slgsale_feed_rowno);
              this.receiveFeedRow_0_Sil();
            }

            if (responseJson.data[1].packaging == 'BAL') {
              this.setState({
                CB1: responseJson.data[1].packaging,
                quan_bale: responseJson.data[1].qty_kg,
                no_of_bale: responseJson.data[1].no_of_packs.toString(),
                Price_bale: responseJson.data[1].price_per_kg.toString(),
                checked1: true,
                BaleStatus: true

              });
              this.saveFeedRow_1_Sil(responseJson.data[1].slgsale_feed_rowno);
              this.receiveFeedRow_1_Sil();
            }

            if (responseJson.data[2].packaging == 'PB') {
              this.setState({
                CB2: responseJson.data[2].packaging,
                quan_pb: responseJson.data[2].qty_kg,
                no_of_pb: responseJson.data[2].no_of_packs.toString(),
                Price_pb: responseJson.data[2].price_per_kg.toString(),
                checked2: true,
                PolytheneStatus: true

              });
              this.saveFeedRow_2_Sil(responseJson.data[2].slgsale_feed_rowno);
              this.receiveFeedRow_2_Sil();
            }
          }

          this.saveSeqNoSil(responseJson.data[0].seq_no);
          this.receiveSeqNoSil();
          Keyboard.dismiss();
        }

        else {
          this.saveSeqNoSil(seq_no + 1);
          this.receiveSeqNoSil();
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdSilage");
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionDelete = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Pro_Ser_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/delete_feed_sellad", {
      method: "DELETE",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sale_row_no: row_no,
        seq_no: seq_no,
        prodsvc_id: Pro_Ser_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.saveSeqNoSil(seq_no);
          this.receiveSeqNoSil();
          this.displayAlert(responseJson.message);
          this.SubmitFunctionNextForUpdate();
          Keyboard.dismiss();
        } else {
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  componentDidMount() {
    const { navigation } = this.props;
    this.focusListener = navigation.addListener("didFocus", () => {
      this.setState(({ uniqueValue }) => ({
        uniqueValue: uniqueValue + 1
      }));
      this.setState({
        isLoading: true,
        DaySil: "",
        feedType: "",
        Comments: "",
        CB: null,
        checked: false,
        BarrelsStatus: false,
        CB1: null,
        checked1: false,
        BaleStatus: false,
        CB2: null,
        checked2: false,
        PolytheneStatus: false,
        quan_brl: "",
        no_of_brl: "",
        Price_brl: "",
        quan_bale: "",
        no_of_bale: "",
        Price_bale: "",
        quan_pb: "",
        no_of_pb: "",
        Price_pb: "",
        Ad_Title: "",
        images_up: null
      });
      this.ShowAlertWithDelay();
      this.receiveLang();
      this.receiveToken();
      this.receiveAdid_Sil();
      this.receiveDaySil();
      this.receiveTitleSil();
      this.receiveRowNoSil();
      this.receiveSeqNoSil();
      this.receiveFeedRow_0_Sil();
      this.receiveFeedRow_1_Sil();
      this.receiveFeedRow_2_Sil();
    });
  }

  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
  }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
  }

  onBackPress = () => {
    this.props.navigation.push('MainScreen')
    return true;
  }

  receiveToken() {
    localstor.retrieveItem('userToken').then((result) => {
      if (result !== null) {
        this.setState({ isLogin: true, Token: result });
      } else {
        this.setState({ Token: null });
      }
    });
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.getPickerElement();
      this.setState({ isLoading: false });
    }, 2000);
  };

  toggle() {
    if (this.state.checked == false) {
      this.setState({ CB: 'BRL' });
    }
    else {
      this.setState({ CB: null });
    }
  }

  toggle1() {
    if (this.state.checked1 == false) {
      this.setState({ CB1: 'BAL' });
    }
    else {
      this.setState({ CB1: null });
    }
  }

  toggle2() {
    if (this.state.checked2 == false) {
      this.setState({ CB2: 'PB' });
    }
    else {
      this.setState({ CB2: null });
    }
  }

  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
  }

  showActionSheet = () => {
    this.ActionSheet.show()
  }
  delimg_ = (index) => {
    const img_key=this.state.img_key
    const newImages = this.state.images_up.filter(element => element.name !== index);
    this.setState({ images_up: newImages });
    

    const imgcont_up = this.state.images_up.length;
    this.setState({ imgcont_up_: imgcont_up });
    
    
  }
  

  takeImageFromCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
    }).then(image => {
      let images = [image];
      const { img_up } = this.state;
      if (img_up !== null) {
        images = images.concat(img_up);
      }
      this.setState({
        image: null,
        img_up: images,
        images_up: images.map((item, i) => {
          return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };
        })
      });
    });
  }

  chooseImageFromPicker = () => {
    if (Platform.OS === 'ios') {
      ImagePicker.openPicker({
        multiple: true,
        waitAnimationEnd: false,
        sortOrder: 'desc',
        includeExif: true,
        forceJpg: true,
        compressImageQuality: 0.4,
      }).then(images => {
        this.setState({
          image: null,
          img_up: images,
          images_up: images.map((item, i) => {
            return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };
          })
        });
      });
    } else {
      AndroidImagePicker.openPicker({
        multiple: true,
        waitAnimationEnd: false,
        sortOrder: 'desc',
        includeExif: true,
        forceJpg: true,
        compressImageQuality: 0.4,
      }).then(images_up => {
        this.setState({
          image: null,
          img_up: images_up,
          images_up: images_up.map((item, i) => {
            // return { uri: item.path, width: item.width, height: item.height, mime: item.mime };
            return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };

          })
        });
      }).catch(e => console.log(e));
    }
  }

  render() {
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
          keyboardVerticalOffset={keyboardVerticalOffset}>
          <ScrollView keyboardShouldPersistTaps={'handled'}>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("s_silage")}</Text>
              {this.state.Adid_Sil !== null ? (
                <View>
                  <Text style={styles.textitem}>
                    {I18n.t("title")} : {this.state.Ad_Title}
                  </Text>
                  <Text style={styles.textitem}>
                    {I18n.t("day")} : {this.state.DaySil} {I18n.t("month")}
                  </Text>
                </View>
              ) : null}

              {this.state.Adid_Sil == null ? (
                <View style={{ flexDirection: "row" }}>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("day")} *
                </Text>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("title")} *
                </Text>
                </View>
              ) : null}

              {this.state.Adid_Sil == null ? (
                <View style={{ flexDirection: "row" }}>
                  <View
                    style={[
                      styles.picker_Style,
                      { width: "50%", marginRight: 5 }
                    ]}
                  >
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                      items={this.state.PickerHolder["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                      onValueChange={(value) =>
                        this.setState({ DaySil: value })
                      }
                      value={this.state.DaySil}
                      ref={(el) => {
                        this.durationPicker = el;
                      }}
                      InputAccessoryView={this.InputAccessoryView}
                      useNativeAndroidPickerStyle={true}
                      Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                      style={{ ...pickerSelectStyles }}
                    />
                  </View>
                  <TextInput
                    placeholder={I18n.t("title")}
                    placeholderTextColor="#6F6E6E"
                    onChangeText={Ad_Title => this.setState({ Ad_Title })}
                    value={this.state.Ad_Title}
                    style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                  ></TextInput>
                </View>
              ) : null}

              <View>
                <Text style={styles.textitem}>{I18n.t("feed_type")} *</Text>
                <View style={styles.picker_Style}>
                  <RNPickerSelect
                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                    items={this.state.PickerHolder["feed"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                    onValueChange={(value) =>
                      this.setState({ feedType: value })
                    }
                    value={this.state.feedType}
                    ref={(el) => {
                      this.feedPicker = el;
                    }}
                    InputAccessoryView={this.InputAccessoryView}
                    useNativeAndroidPickerStyle={true}
                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                    style={{ ...pickerSelectStyles }}
                  />
                </View>
              </View>

              <View style={{ flexDirection: 'row', marginLeft: '2%', }}>
                <Text style={[styles.textitem, { width: '30%' }]}>{I18n.t("packaging")} *</Text>
                <Text style={[styles.textitem, { width: '40%' }]}>{I18n.t("qty_kg")} *</Text>
                <Text style={[styles.textitem, { width: '30%' }]}>{I18n.t("pri_per_kg")}</Text>
                {/* <Text style={[styles.textitem, { width: '20.333%' }]}>{I18n.t("no_of_units")}</Text> */}
              </View>

              <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                <View style={{ width: '25%', flexDirection: 'row', alignItems: 'center' }}>
                  <CheckBox
                    tintColors={{ true: COLOR.PRIMARY }}
                    value={this.state.checked}
                    style={{ width: 20, height: 20, marginRight: 8 }}
                    boxType={'square'}
                    onCheckColor={COLOR.PRIMARY}
                    onTintColor={COLOR.PRIMARY}
                    onValueChange={() => {
                      this.setState(prevstate => (
                        {
                          BarrelsStatus: !prevstate.checked,
                          checked: !prevstate.checked
                        }
                      ))
                      this.toggle();
                    }}
                  />
                  <Text style={[styles.textitem]}>{I18n.t("barrels")}</Text>
                </View>

                <TextInput
                  placeholder={I18n.t("qty_kg")}
                  placeholderTextColor="#6F6E6E"
                  keyboardType="numeric"
                  maxLength={7}
                  onChangeText={quan_brl => this.setState({ quan_brl })}
                  value={this.state.quan_brl}
                  style={[styles.textbox1, { width: '35%' }]}
                  editable={this.state.BarrelsStatus}>
                </TextInput>

                <NumberFormat
                  value={this.state.Price_brl}
                  displayType={"text"}
                  thousandSeparator={true}
                  decimalSeparator={"."}
                  // prefix={"Rs."}
                  renderText={value => (
                    <TextInput
                      placeholder={I18n.t("pri_per_kg")}
                      returnKeyType="next"
                      onChangeText={Price_brl => this.setState({ Price_brl })}
                      value={value}
                      placeholderTextColor="#6F6E6E"
                      maxLength={13}
                      style={[styles.textbox2, { width: '25%' }]}
                      keyboardType="numeric"
                      editable={this.state.BarrelsStatus}
                    />
                  )}
                />
              </View>
              <View>

                <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                  <View style={{ width: '25%', flexDirection: 'row', alignItems: 'center' }}>
                    <CheckBox
                      tintColors={{ true: COLOR.PRIMARY }}
                      value={this.state.checked1}
                      style={{ width: 20, height: 20, marginRight: 8 }}
                      boxType={'square'}
                      onCheckColor={COLOR.PRIMARY}
                      onTintColor={COLOR.PRIMARY}
                      onValueChange={() => {
                        this.setState(prevstate => (
                          {
                            BaleStatus: !prevstate.checked1,
                            checked1: !prevstate.checked1
                          }
                        ))
                        this.toggle1();
                      }}
                    />
                    <Text style={[styles.textitem]}>{I18n.t("bale")}</Text>
                  </View>
                  <TextInput
                    placeholder={I18n.t("qty_kg")}
                    placeholderTextColor="#6F6E6E"
                    keyboardType="numeric"
                    maxLength={7}
                    onChangeText={quan_bale => this.setState({ quan_bale })}
                    value={this.state.quan_bale}
                    style={[styles.textbox1, { width: '35%' }]}
                    editable={this.state.BaleStatus}
                  >
                  </TextInput>
                  <NumberFormat
                    value={this.state.Price_bale}
                    displayType={"text"}
                    thousandSeparator={true}
                    decimalSeparator={"."}
                    // prefix={"Rs."}
                    renderText={value => (
                      <TextInput
                        placeholder={I18n.t("pri_per_kg")}
                        returnKeyType="next"
                        onChangeText={Price_bale => this.setState({ Price_bale })}
                        value={value}
                        placeholderTextColor="#6F6E6E"
                        maxLength={13}
                        style={[styles.textbox2, { width: '25%' }]}
                        keyboardType="numeric"
                        editable={this.state.BaleStatus}
                      />
                    )}
                  />
                </View>

                <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                  <View style={{ width: '25%', flexDirection: 'row', alignItems: 'center' }}>
                    <CheckBox
                      tintColors={{ true: COLOR.PRIMARY }}
                      value={this.state.checked2}
                      style={{ width: 20, height: 20, marginRight: 8 }}
                      boxType={'square'}
                      onCheckColor={COLOR.PRIMARY}
                      onTintColor={COLOR.PRIMARY}
                      onValueChange={() => {
                        this.setState(prevstate => (
                          {
                            PolytheneStatus: !prevstate.checked2,
                            checked2: !prevstate.checked2
                          }
                        ))
                        this.toggle2();
                      }}
                    />
                    <Text style={[styles.textitem]}>{I18n.t("polythene")}</Text>
                  </View>
                  <TextInput
                    placeholder={I18n.t("qty_kg")}
                    placeholderTextColor="#6F6E6E"
                    keyboardType="numeric"
                    maxLength={7}
                    onChangeText={quan_pb => this.setState({ quan_pb })}
                    value={this.state.quan_pb}
                    style={[styles.textbox1, { width: '35%' }]}
                    editable={this.state.PolytheneStatus}>
                  </TextInput>
                  <NumberFormat
                    value={this.state.Price_pb}
                    displayType={"text"}
                    thousandSeparator={true}
                    decimalSeparator={"."}
                    // prefix={"Rs."}
                    renderText={value => (
                      <TextInput
                        placeholder={I18n.t("pri_per_kg")}
                        returnKeyType="next"
                        onChangeText={Price_pb => this.setState({ Price_pb })}
                        value={value}
                        placeholderTextColor="#6F6E6E"
                        maxLength={13}
                        style={[styles.textbox2, { width: '25%' }]}
                        keyboardType="numeric"
                        editable={this.state.PolytheneStatus}
                      />
                    )}
                  />
                </View>
                <Text style={styles.textitem}>{I18n.t("sel_img")}</Text>
                <View style={{ flexDirection: "row", flexWrap: 'wrap' }} key={this.state.img_key}>
                
                {this.state.images_up ? this.state.images_up.map(i => <TouchableOpacity
                  onPress={() => this.showActionSheet()}
                  key={i.uri}
                  >
                  <Icon 
                  name="md-close" 
                  
                  onPress={() => this.delimg_(i.name)}
                  style={{
                      position: 'absolute',
                      left: 8,
                      right: 0,
                      top: 0,
                      bottom: 0
                    }}/>
                    <Image style={styles.ImageContainerView_ad_view} source={i} />
                 {/* onPress={this.clickHead}
                 onPress={this.selectPhotoTapped.bind(this)} */}
                
                </TouchableOpacity>):null }
               
                  </View>
                  <View>
                    {/* {this.state.imgcont_up_> 5 ?(null): */}
                 <TouchableOpacity
                  onPress={() => this.showActionSheet()}
                  style={styles.ImageContainerUpl_ad_}
                // onPress={this.clickHead}
                // onPress={this.selectPhotoTapped.bind(this)}
                 >
                    <View style={styles.ImageContainerUpl_ad_}>

                      {this.state.imgcont_upld === 1 || this.state.ImageSource === null ? <Text style={styles.textitem_img_u}>{I18n.t("sel_img")}</Text> :
                        <Image style={styles.ImageContainerUpl_ad_} source={this.state.ImageSource} />
                      }

                    </View>
                  </TouchableOpacity>
                  {/* } */}
                  </View>  
                <Text style={styles.textitem}>{I18n.t("comments")} </Text>
                <TextInput
                  multiline={true}
                  placeholder={I18n.t("cmt_sil")}
                  placeholderTextColor="#6F6E6E"
                  onChangeText={Comments => this.setState({ Comments })}
                  value={this.state.Comments}
                  style={[styles.txtinput, { height: 100 }]}
                >
                </TextInput>
              </View>

              <View style={styles.ClickYes}>
                <Text style={styles.textitem}>{I18n.t("ad_feed_text")} </Text>
                <TouchableOpacity onPress={this.SubmitFunctionYes}><Text style={[styles.textitem, { marginLeft: -18, color: 'orange' }]} >{I18n.t("yes")}</Text></TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                <View style={{ justifyContent: 'flex-start', }}>
                  {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionPre}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("previous_btn")}</Text></TouchableOpacity> : null}
                </View>
                <View style={{ justifyContent: 'flex-start', }}>
                  {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionNxt}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("next_btn")}</Text></TouchableOpacity> : null}
                </View>
              </View>
              <TouchableOpacity
                style={styles.AllBtn}
                onPress={e => { this.SubmitFunctionNo(e) }}
              >
                <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
              </TouchableOpacity>
              {this.state.seq_no !== null ? <TouchableOpacity
                style={[styles.AllBtn, { marginTop: 5 }]}
                onPress={this.SubmitFunctionUpdate}
              >
                <Text style={styles.btn_txt}>{I18n.t("update")}</Text>
              </TouchableOpacity> : null}
              {this.state.seq_no !== null ? <TouchableOpacity
                style={[styles.AllBtn, { marginTop: 5 }]}
                onPress={this.SubmitFunctionDelete}
              >
                <Text style={styles.btn_txt}>{I18n.t("delete")}</Text>
              </TouchableOpacity> : null}
            </View>
            <ActionSheet
              ref={o => this.ActionSheet = o}
              title={'Add Photos'}
              options={['Gallery', 'Camera', 'Cancel']}
              cancelButtonIndex={2}
              onPress={(index) => {
                if (index === 0) {
                  this.chooseImageFromPicker()
                } else if (index === 1) {
                  this.takeImageFromCamera()
                }
              }}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
}

export default SaleAdSilage;