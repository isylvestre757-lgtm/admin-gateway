pipeline {
    agent any
    tools {
       
        jdk 'openjdk-8'
    }
    stages {
                stage ('checkout') {
                    steps {
                        checkout scm
                    }
                }

                stage ('Show version JAVA') {
                    steps {  
                            sh "java -version"
                        }
                
                }
 
                stage('clean') {
                     steps { 
                        sh "chmod +x mvnw"
                        sh "./mvnw clean"
                     }
                }

               /* stage('install tools') {
                     steps { 
                        sh "./mvnw com.github.eirslett:frontend-maven-plugin:install-node-and-npm -DnodeVersion=v10.14.1 -DnpmVersion=6.4.1"
                     }
                }
                
                stage('npm install') {
                     steps { 
                        sh "./mvnw com.github.eirslett:frontend-maven-plugin:npm"
                     }
                }*/

                
                stage('packaging') {
                     steps { 
                        sh "./mvnw verify -Pprod -DskipTests"
                        archiveArtifacts artifacts: '**/target/*.war', fingerprint: true
                     }
                 }


                stage('Deploy') {
                       steps { 
                            sh "cp /var/lib/jenkins/workspace/admin-gateway/target/admingateway-1.1.3.war /home/srvgestamo/script/admingateway"   
                            
                            /* sh "cd /home/srvgestamo/script/admingateway && ./restart_admingateway.sh" */

                       }
                    
                    
                }

           }
}

 
