package sn.cmu.admin.service.dto;

public class ObjectMailDTO {

    private String mail;
    private String baseUrl;

    

    public ObjectMailDTO(String mail, String baseUrl) {
        this.mail = mail;
        this.baseUrl = baseUrl;
    }

    public String getMail() {
        return mail;
    }

    public void setMail(String mail) {
        this.mail = mail;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    public void setBaseUrl(String baseUrl) {
        this.baseUrl = baseUrl;
    }

    public ObjectMailDTO() {
    }
    
    

}