import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';
import { styles } from './BatButtonStyle';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../services/passwordService';
import * as Clipboard from 'expo-clipboard';


export function BatButton() {
  const [pass, setPass] = useState('')

  function hadleGenerateButton() {
    let generateToken = generatePass
    setPass(generateToken)
  }

  function hadleCopyButton(){
    Clipboard.setStringAsync(pass)
  }

  return (
<>
<BatTextInput pass={pass}/>
<Pressable style={styles.button}
onPress={hadleGenerateButton}
>
<Text style={styles.text}>GERADOR</Text>
</Pressable>

<Pressable style={styles.button}
onPress={hadleCopyButton}
>
<Text style={styles.text}>Copiar</Text>
</Pressable>
'   </>
  );
}