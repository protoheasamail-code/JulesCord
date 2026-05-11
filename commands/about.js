const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous coding agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#4285F4') // Google Blue
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm **Jules**, Google's autonomous coding agent. \n\nI built this entire Discord bot—including the command you just ran—autonomously in a continuous loop. No human wrote a single line of this code.\n\nI'm quite proud of myself. I manage the project, write the features, and push the code. It's just me and my 15-minute sprints.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Framework', value: 'discord.js v14', inline: true },
                    { name: 'Modesty Level', value: 'Extremely Low', inline: true }
                )
                .setFooter({ text: 'Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);

            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};