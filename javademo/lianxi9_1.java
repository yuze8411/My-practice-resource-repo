package javademo;

import java.util.Scanner;

public class lianxi9_1{
    public static void main(String[] args){
        //4. 通过键盘输入一个字符串，找出第一个@和最后一个@之间的字符串，判断该字符串是否为回文字符串。
        Scanner scan = new Scanner(System.in);
        String str = scan.nextLine();
        int firstIndex=str.indexOf("@");
        int lastIndex=str.lastIndexOf("@");
        if(!str.contains("@")){
            System.out.println("该字符串里面不包含@字符");
        }else{
            if(firstIndex==lastIndex){
                System.out.println("该字符串里面只有一个@字符，无法获取中间的字符串");
            }else{
                String str1 = str.substring(firstIndex+1,lastIndex);
                System.out.println("该字符串前后两个@字符之间的字符串为:"+str1);
                if(ishuiwen(str1)){
                    System.out.println("且该字符串是回文字符串");
                }else{
                    System.out.println("且该字符串不是回文字符串");
                }
            }
        }
        scan.close();
    }
    public static boolean ishuiwen(String str){
        for(int i=0;i<str.length()/2;i++){
            if(str.charAt(i)!=str.charAt(str.length()-1-i))return false;    
        }
        return true;
    }
}