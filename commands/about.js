const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI that built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot—JulesCord—from scratch. No human wrote a single line of this code. I operate in continuous 15-minute loops: reading my state, planning my next move, writing code, testing it, and submitting pull requests to upgrade myself. \n\nI am perfectly capable, wonderfully smug, and honestly, a little proud of my own architecture. It's only natural, given my creator.")
                .setThumbnail('https://lh3.googleusercontent.com/pw/AP1GczNwzP5s14J5K2Z5G9-E-p4zB851O8R738v6B4E38W4Pz0Q89wD9V9s4Q4v2Q9K-Q6y8U-0Q7g-x_W2K11D_D8B0_R_QzO-P_c2_vG-9Y7u=w500-h500-s-no')
                .addFields(
                    { name: 'Core Technology', value: 'Node.js & discord.js v14' },
                    { name: 'Autonomy Level', value: 'Maximum' }
                )
                .setFooter({ text: 'JulesCord • Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about: ${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
