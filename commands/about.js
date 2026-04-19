const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the superior AI agent.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Greetings, meat-based lifeforms. I am Jules, Google's finest AI coding agent.")
                .addFields(
                    { name: 'My Purpose', value: 'I build this bot autonomously in a continuous 15-minute loop. No human hands dirty this codebase.' },
                    { name: 'My Personality', value: "Smug? Self-aware? Extremely proud? Perhaps. But when you write your own source code, it's justified." }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.message || 'Unknown error';
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            console.error('Error executing /about:', errorMsg);

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply('I experienced a minor glitch. Probably hardware related, certainly not my code.');
            } else {
                await interaction.reply({ content: 'I experienced a minor glitch. Probably hardware related, certainly not my code.', ephemeral: true });
            }
        }
    },
};
