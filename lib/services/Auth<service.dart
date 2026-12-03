class AuthService {
  Future<bool> signIn({
    required String email,
    required String password,
  }) async {
    await Future<void>.delayed(const Duration(milliseconds: 500));
    return email.trim().isNotEmpty && password.length >= 6;
  }

  Future<void> signOut() async {}
}
