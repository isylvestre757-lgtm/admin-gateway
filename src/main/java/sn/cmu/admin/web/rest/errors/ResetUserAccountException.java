package sn.cmu.admin.web.rest.errors;

public class ResetUserAccountException extends BadRequestAlertException {

    private static final long serialVersionUID = 1L;

    public ResetUserAccountException() {
        super(ErrorConstants.RESET_ACCOUNT_USER_FAILURE_TYPE, "Echec de la réinitialisation du mot de passe !", "userManagement", "useraccountfailure");
    }
}
