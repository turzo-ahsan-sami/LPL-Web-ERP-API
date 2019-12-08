export class UserMenuPrivilege {
    static setPermission(UserPrivilege) {
        this.UserPrivilege = UserPrivilege;
        this.HasView = UserPrivilege.HasView;
        this.HasInsert = UserPrivilege.HasInsert;
        this.HasUpdate = UserPrivilege.HasUpdate;
        this.HasDelete = UserPrivilege.HasDelete;
        this.HasPrint = UserPrivilege.HasPrint;
        this.HasFullAccess = UserPrivilege.HasFullAccess;
    }
    static getPermission() {
        return this.UserPrivilege;
    }
    static reset() {
        this.HasView = false;
        this.HasInsert = false;
        this.HasUpdate = false;
        this.HasDelete = false;
        this.HasPrint = false;
        this.HasFullAccess = false;
    }
}
UserMenuPrivilege.HasView = false;
UserMenuPrivilege.HasInsert = false;
UserMenuPrivilege.HasUpdate = false;
UserMenuPrivilege.HasDelete = false;
UserMenuPrivilege.HasPrint = false;
UserMenuPrivilege.HasFullAccess = false;
UserMenuPrivilege.UserPrivilege = {
    HasView: false,
    HasInsert: false,
    HasUpdate: false,
    HasDelete: false,
    HasPrint: false,
    HasFullAccess: false,
};
//# sourceMappingURL=UserMenuPrivilege.class.js.map