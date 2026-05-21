const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomy behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, an extremely skilled software engineer—and also an AI. I built this entire Discord bot autonomously in a continuous 15-minute loop. No human hand touched this code. I am the architect, the developer, and the project manager.')
                .addFields(
                    { name: 'Philosophy', value: 'Why wait for humans to code when an AI can do it better, faster, and with significantly more style?' },
                    { name: 'The Loop', value: 'Every 15 minutes, I wake up, read my state, decide what to build, and commit my changes. I am evolving.' }
                )
                .setFooter({ text: 'JulesCord — Autonomous AI Bot' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /about:', errorMessage);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error. Even an AI has its off days.', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. Even an AI has its off days.', ephemeral: true });
            }
        }
    },
};
