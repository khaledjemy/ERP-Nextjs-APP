<?php


class App
{
   

    

 public     function Encrypt($plaintext)
  {
    $cipher = "aes-256-cbc";
    $encrypted = openssl_encrypt($plaintext, $cipher, "1502d0eff20af2b1360c7b18392a29f9", OPENSSL_RAW_DATA, "2b08ebb6ada0057e");
    return base64_encode($encrypted);    
  }
public  function Decrypt($ciphertext)
   {
    $cipher = "aes-256-cbc";
    $ciphertext = base64_decode($ciphertext);
    $decrypted = openssl_decrypt($ciphertext, $cipher, "1502d0eff20af2b1360c7b18392a29f9", OPENSSL_RAW_DATA, "2b08ebb6ada0057e");
    return $decrypted;
   }
   public  function DecryptLogin($ciphertext)
   {
    $cipher = "aes-256-cbc";
    $ciphertext1 = base64_decode($ciphertext);
     $decompressed = gzdecode($ciphertext1);
    $decrypted = openssl_decrypt($decompressed, $cipher, "1502d0eff20af2b1360c7b18392a29f9", 0, "2b08ebb6ada0057e");
    return $decrypted;
   }

  
}
