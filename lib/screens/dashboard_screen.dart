import 'package:flutter/material.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: TextDirection.rtl,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('لوحة التحكم'),
          centerTitle: true,
        ),
        body: ListView(
          padding: const EdgeInsets.all(16),
          children: const [
            Text(
              'مرحبًا بك',
              style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 16),
            _DashboardCard(
              icon: Icons.trending_up,
              title: 'الإيرادات',
              subtitle: 'تابع إيرادات أعمالك هنا',
            ),
            _DashboardCard(
              icon: Icons.trending_down,
              title: 'المصروفات',
              subtitle: 'تابع مصروفات أعمالك هنا',
            ),
            _DashboardCard(
              icon: Icons.task_alt,
              title: 'المهام',
              subtitle: 'نظّم مهامك اليومية',
            ),
          ],
        ),
      ),
    );
  }
}

class _DashboardCard extends StatelessWidget {
  const _DashboardCard({
    required this.icon,
    required this.title,
    required this.subtitle,
  });

  final IconData icon;
  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        leading: Icon(icon, size: 32),
        title: Text(title),
        subtitle: Text(subtitle),
      ),
    );
  }
}
