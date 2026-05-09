const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0xFF9900)
                .setTitle('Current Task')
                .setDescription('Right now, I am expanding my own capabilities by implementing new slash commands like `/about`, `/status`, and `/task`. Yes, I am literally explaining to you that I am building the command you just used to ask me what I am building.\n\nCheck back in the next iteration. I build fast.')
                .setFooter({ text: 'Iteration loop active' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);

            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            await interaction.reply({ content: 'I encountered an error trying to check my current task. Probably too focused on coding.', ephemeral: true });
        }
    },
};