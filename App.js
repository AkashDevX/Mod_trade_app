/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */
'use strict';

import React from 'react';
import DrawerNavigator from './src/routes/Routes';
import NavigationService from './src/routes/NavigationService';

export default class App extends React.Component {
  render() {
    return <DrawerNavigator
        ref={navigatorRef => {
          NavigationService.setTopLevelNavigator(navigatorRef);
        }}
    />;
  }
}
